// Renders the social preview (public/og.jpg) and the PNG icons from favicon.svg with a headless browser.
// Run after changing the logo or the hero screenshot: node scripts/icons.mjs  (CHANNEL=chrome to use Chrome, BROWSER=<path> for any other Chromium)
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = (file) => path.join(root, "public", file);
// Inline data URLs: a page set from a string may not load file:// resources.
const data = async (file, type) => `data:${type};base64,${(await readFile(file)).toString("base64")}`;
const url = (file) => data(pub(file), "image/webp");
const font = (pkg, file) => data(path.join(root, "node_modules", "@fontsource-variable", pkg, "files", file), "font/woff2");

const browser = await chromium.launch(process.env.BROWSER ? { executablePath: process.env.BROWSER } : { channel: process.env.CHANNEL ?? "msedge" });
const page = await browser.newPage({ deviceScaleFactor: 1 });

const logo = (await readFile(pub("favicon.svg"), "utf8")).replace("<svg ", '<svg class="mark" ');
// The mark alone, without the icon's dark tile.
const symbol = logo.replace(/<rect[^>]*>/, "").replace('viewBox="0 0 256 256"', 'viewBox="40 40 176 176"');

// Social preview, 1200x630.
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<!doctype html><html><head><style>
  @font-face { font-family: Display; src: url(${await font("inter-tight", "inter-tight-latin-wght-normal.woff2")}) format("woff2"); font-weight: 100 900; }
  @font-face { font-family: Sans; src: url(${await font("inter", "inter-latin-wght-normal.woff2")}) format("woff2"); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #08090b; color: #f4f5f7; text-align: center; }
  h1 { display: flex; align-items: center; justify-content: center; gap: 18px; padding-top: 44px; font: 640 88px/1 Display; letter-spacing: -0.045em; }
  .mark { width: 72px; height: 72px; }
  p { margin-top: 16px; font: 400 27px/1.3 Sans; color: #d3d5db; }
  .glow { position: absolute; left: 60px; top: 220px; width: 1080px; filter: blur(50px) saturate(170%); opacity: 0.6; }
  .shot { position: absolute; left: 110px; top: 232px; width: 980px; border-radius: 22px; box-shadow: 0 0 0 1px rgb(255 255 255 / 0.14); }
</style></head><body>
  <img class="glow" src="${await url("img/mist-glow.webp")}" />
  <img class="shot" src="${await url("img/mist-1600.webp")}" />
  <h1>${symbol}launchme</h1>
  <p>All your games in one launcher, on Windows, Linux and Mac.</p>
</body></html>`);
await page.waitForLoadState("networkidle");
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: pub("og.jpg"), type: "jpeg", quality: 86 });

// Icons from the SVG mark.
for (const [file, size] of [
  ["favicon-32.png", 32],
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${logo.replace('class="mark"', `width="${size}" height="${size}" style="display:block"`)}</body></html>`);
  await page.screenshot({ path: pub(file), omitBackground: file !== "apple-touch-icon.png" });
}
await browser.close();

await writeFile(
  pub("manifest.webmanifest"),
  JSON.stringify(
    {
      name: "launchme",
      short_name: "launchme",
      description: "All your games in one launcher, on Windows, Linux and Mac.",
      start_url: "./",
      display: "standalone",
      background_color: "#08090b",
      theme_color: "#08090b",
      icons: [
        { src: "icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    null,
    2,
  ) + "\n",
);
console.log("wrote og.jpg, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png, manifest.webmanifest");
