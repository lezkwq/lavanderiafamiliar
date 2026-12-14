// Optional preparation: install sharp or supply SHARP_MODULE / NODE_PATH.
const fs = require("node:fs"),
  path = require("node:path");
let sharp;
try {
  sharp = require("sharp");
} catch {
  sharp = require(
    process.env.SHARP_MODULE ||
      "C:/Users/User/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp",
  );
}
const root = path.resolve(__dirname, "..");
(async () => {
  const source = path.join(root, "docs/familiar-logo-transparent-approved.png");
  const logo = await sharp(source)
    .trim()
    .resize({ width: 672 })
    .png({ compressionLevel: 9 })
    .toBuffer();
  await sharp(logo).toFile(path.join(root, "public/brand/familiar-logo.png"));
  await sharp(logo)
    .resize({ width: 224 })
    .png()
    .toFile(path.join(root, "public/brand/familiar-header.png"));
  await sharp(logo)
    .resize({ width: 336 })
    .png()
    .toFile(path.join(root, "public/brand/familiar-footer.png"));
  const bowl = await sharp(source)
    .extract({ left: 64, top: 530, width: 1128, height: 564 })
    .png()
    .toBuffer();
  const symbol = await sharp(bowl).trim().png().toBuffer();
  const sizes = [16, 32, 48, 180, 192, 512];
  for (const size of sizes)
    await sharp(symbol)
      .resize(size, size, { fit: "contain", background: "#fff" })
      .png()
      .toFile(path.join(root, "public/icons/familiar-" + size + ".png"));
  const icoSizes = [16, 32, 48],
    images = icoSizes.map((s) =>
      fs.readFileSync(path.join(root, "public/icons/familiar-" + s + ".png")),
    );
  const header = Buffer.alloc(6 + icoSizes.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(icoSizes.length, 4);
  let offset = header.length;
  icoSizes.forEach((size, index) => {
    const entry = 6 + index * 16;
    header[entry] = size;
    header[entry + 1] = size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(images[index].length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += images[index].length;
  });
  fs.writeFileSync(
    path.join(root, "public/favicon.ico"),
    Buffer.concat([header, ...images]),
  );
  console.log(
    "Approved transparent logo, header/footer variants and favicons generated.",
  );
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
