const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  ({ chromium } = require(
    process.env.PLAYWRIGHT_MODULE ||
      "C:/Users/User/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright",
  ));
}
const business = require("../src/data/business.json");
const base = process.env.HERO_TEST_URL || "http://127.0.0.1:5173";
const output = path.resolve(process.env.QA_OUTPUT_DIR || "../../outputs");
fs.mkdirSync(output, { recursive: true });
const report = { widths: [], errors: [], links: 0 };
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  try {
    for (const width of [
      320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920,
    ]) {
      const page = await browser.newPage({
        viewport: { width, height: width < 768 ? 844 : 1000 },
        reducedMotion: "reduce",
      });
      page.on("pageerror", (e) => report.errors.push(String(e)));
      page.on("console", (m) => {
        if (m.type() === "error") report.errors.push(m.text());
      });
      await page.goto(base);
      await page.evaluate(() => document.fonts.ready);
      // Load every lazy image and check the complete page at each target width.
      await page.evaluate(async () => {
        for (const img of document.images) {
          img.loading = "eager";
          try {
            await img.decode();
          } catch {
            /* checked below */
          }
        }
      });
      const result = await page.evaluate(() => ({
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        broken: [...document.images]
          .filter((i) => !i.complete || !i.naturalWidth)
          .map((i) => i.src),
        smallTargets: [...document.querySelectorAll("a,button")]
          .filter(
            (e) =>
              e.getBoundingClientRect().width &&
              e.getBoundingClientRect().height < 39,
          )
          .map((e) => e.textContent),
        overflows: [
          ...document.querySelectorAll("h1,h2,h3,p,a,address,blockquote"),
        ]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            return r.width && (r.left < -0.5 || r.right > innerWidth + 0.5);
          })
          .map((e) => e.textContent),
      }));
      assert.equal(
        result.scrollWidth,
        width,
        "Horizontal overflow at " + width,
      );
      assert.deepEqual(result.broken, []);
      assert.deepEqual(result.overflows, [], "Text overflow at " + width);
      assert.deepEqual(result.smallTargets, [], "Small targets at " + width);
      assert.equal(await page.locator("h1").count(), 1);
      await page.keyboard.press("Tab");
      assert.equal(await page.locator(".skip-link").evaluate(e => e.matches(":focus") && getComputedStyle(e).opacity === "1"), true);
      await page.keyboard.press("Tab");
      for (const review of business.reviews) {
        assert.equal(
          await page
            .getByText("“" + review.text + "”", { exact: true })
            .count(),
          1,
        );
      }
      const hrefs = await page
        .locator("a")
        .evaluateAll((nodes) => nodes.map((a) => a.getAttribute("href")));
      for (const href of hrefs) {
        if (href.startsWith("#"))
          assert.equal(await page.locator(href).count(), 1);
        if (href.startsWith("https://wa.me")) {
          const url = new URL(href);
          assert.equal(url.pathname, "/5547989066258");
          assert(url.searchParams.get("text")?.startsWith("Olá!"));
          report.links++;
        }
      }
      const body = await page.locator("body").innerText();
      assert(!/[←→↗↘⇢➜➔]/u.test(body));
      assert(!/Pioneira|Itaja[ií]|Desde 2008|4,9|76 avaliações/i.test(body));
      if (width < 1024) {
        await page.locator(".menu-toggle").click();
        assert.equal(
          await page.locator(".menu-toggle").getAttribute("aria-expanded"),
          "true",
        );
        assert.equal(
          await page.evaluate(() => document.activeElement?.textContent),
          "Início",
        );
        await page.keyboard.press("Shift+Tab");
        assert.equal(
          await page.evaluate(() => document.activeElement?.className),
          "menu-toggle",
        );
        await page.keyboard.press("Shift+Tab");
        assert.equal(
          await page.evaluate(() => document.activeElement?.className),
          "mobile-menu-contact",
        );
        await page.keyboard.press("Tab");
        assert.equal(
          await page.evaluate(() => document.activeElement?.className),
          "menu-toggle",
        );
        await page.keyboard.press("Escape");
        assert.equal(
          await page.locator(".menu-toggle").getAttribute("aria-expanded"),
          "false",
        );
        await page.locator(".menu-toggle").click();
        await page.locator('#mobile-navigation a[href="#servicos"]').click();
        assert.equal(
          await page.locator(".menu-toggle").getAttribute("aria-expanded"),
          "false",
        );
      }
      if (width < 768) {
        await page.waitForFunction(() => document.querySelector('.mobile-whatsapp')?.dataset.visible === 'true');
        const position = () => page.locator('.mobile-whatsapp').evaluate(e => ({
          bottom: innerHeight - e.getBoundingClientRect().bottom,
          transform: getComputedStyle(e).transform,
          visible: getComputedStyle(e).visibility,
          target: e.getAttribute('target'),
        }));
        const before = await position();
        assert.deepEqual(before, {bottom:14, transform:'none', visible:'visible', target:null});
        await page.keyboard.press('PageDown');
        assert.deepEqual(await position(), before, 'WhatsApp button must stay in the same corner while scrolling');
      }
      if ([390, 1440].includes(width)) {
        await page.evaluate(() => {
          document.activeElement?.blur();
          scrollTo(0, 0);
        });
        await page.screenshot({
          path: path.join(output, "site-" + width + ".png"),
          fullPage: true,
          animations: "disabled",
        });
        await page
          .locator("#avaliacoes")
          .screenshot({
            path: path.join(output, "avaliacoes-" + width + ".png"),
            animations: "disabled",
          });
        await page
          .locator("#servicos")
          .screenshot({
            path: path.join(output, "servicos-" + width + ".png"),
            animations: "disabled",
          });
      }
      report.widths.push(result);
      console.log("PASS layout", width);
      await page.close();
    }
    assert.deepEqual(report.errors, []);
  } finally {
    fs.writeFileSync(
      path.join(output, "site-tests.json"),
      JSON.stringify(report, null, 2),
    );
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
