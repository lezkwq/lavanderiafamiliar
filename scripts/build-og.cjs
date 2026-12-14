let sharp;
try {
  sharp = require("sharp");
} catch {
  sharp = require(
    process.env.SHARP_MODULE ||
      "C:/Users/User/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp",
  );
}
const path = require("node:path");
const root = path.resolve(__dirname, "..");
(async () => {
  const photo = await sharp(path.join(root, "public/images/tecidos.webp"))
    .resize(530, 630, { fit: "cover" })
    .toBuffer();
  const logo = await sharp(path.join(root, "public/brand/familiar-logo.png"))
    .resize({ width: 166 })
    .toBuffer();
  const text = Buffer.from(
    '<svg width="1200" height="630"><style>text{font-family:Arial,sans-serif;fill:#14264a}</style><text x="70" y="320" font-size="49" font-weight="700">Lavanderia Familiar</text><text x="72" y="386" font-size="30">Cuidado profissional</text><text x="72" y="428" font-size="30">com suas peças.</text><text x="72" y="534" font-size="20" fill="#075ca8">JARAGUÁ DO SUL · SANTA CATARINA</text></svg>',
  );
  await sharp({
    create: { width: 1200, height: 630, channels: 3, background: "#eaf5fc" },
  })
    .composite([
      { input: photo, left: 670, top: 0 },
      { input: logo, left: 70, top: 54 },
      { input: text },
    ])
    .jpeg({ quality: 90 })
    .toFile(path.join(root, "public/brand/familiar-og.jpg"));
  console.log("Custom OG composition: 1200 × 630");
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
