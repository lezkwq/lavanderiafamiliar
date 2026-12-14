// PUBLIC_SITE_URL=https://your-confirmed-domain.example node scripts/sync-business-seo.cjs
const fs = require("node:fs"),
  path = require("node:path");
const root = path.resolve(__dirname, "..");
const business = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/business.json"), "utf8"),
);
const title = business.name + " | Lavanderia em Jaraguá do Sul, SC";
const description =
  "Lavanderia profissional em Jaraguá do Sul. Lavagem de tapetes, edredons, cobertores, cortinas e roupas, com coleta e entrega. Solicite seu orçamento.";
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const publicURL = process.env.PUBLIC_SITE_URL?.trim();
let origin;
if (publicURL) {
  const url = new URL(publicURL);
  if (url.protocol !== "https:") throw Error("PUBLIC_SITE_URL must use HTTPS");
  origin = url.origin;
}
const address = { ...business.address };
delete address.neighborhood;
const schema = {
  "@context": "https://schema.org",
  "@type": "DryCleaningOrLaundry",
  name: business.name,
  telephone: business.telephone,
  address: { "@type": "PostalAddress", ...address },
  hasMap: business.maps,
  sameAs: [business.instagram],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de lavanderia",
    itemListElement: business.services.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};
// Only independently confirmed hours go in structured data.
if (business.openingHoursConfirmed)
  schema.openingHoursSpecification = [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "18:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "12:00",
    },
  ];
else if (business.confirmedOpeningDays)
  schema.openingHoursSpecification = [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: business.confirmedOpeningDays.filter(
        (day) => !["Saturday", "Sunday"].includes(day),
      ),
      opens: "08:30",
      closes: "18:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "12:00",
    },
  ];
if (origin) schema.url = origin + "/";
const html = `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="UTF-8"/><meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"/>
<meta name="theme-color" content="#075ca8"/>
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"/>
<link rel="icon" type="image/png" href="/icons/familiar-32.png" sizes="32x32"/>
<link rel="icon" type="image/png" href="/icons/familiar-16.png" sizes="16x16"/>
<link rel="apple-touch-icon" href="/icons/familiar-180.png" sizes="180x180"/>
<link rel="manifest" href="/site.webmanifest"/>
<link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin/>
<meta property="og:type" content="website"/><meta property="og:locale" content="pt_BR"/>
<meta property="og:site_name" content="${esc(business.name)}"/>
<meta property="og:title" content="${esc(title)}"/>
<meta property="og:description" content="${esc(description)}"/>
<meta property="og:image" content="${origin || ""}/brand/familiar-og.jpg"/>
<meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/>
<meta property="og:image:alt" content="Lavanderia Familiar, cuidado profissional com suas peças em Jaraguá do Sul"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${esc(title)}"/><meta name="twitter:description" content="${esc(description)}"/>
<meta name="twitter:image" content="${origin || ""}/brand/familiar-og.jpg"/>
${origin ? '<link rel="canonical" href="' + esc(origin) + '/"/><meta property="og:url" content="' + esc(origin) + '/"/>' : ""}
<script type="application/ld+json">${JSON.stringify(schema, null, 2).replaceAll("<", "\\u003c")}</script>
</head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>\n`;
fs.writeFileSync(path.join(root, "index.html"), html);
console.log(
  "Metadata updated; public domain " +
    (origin || "not set (canonical omitted)."),
);
