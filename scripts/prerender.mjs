// Renders the page into static HTML in both languages (dist/, dist/pl/). The old second layout's
// addresses (/v2/, /pl/v2/) send visitors to the page that replaced it.
// The newest GitHub release is fetched now and baked in; the browser refreshes it later.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const server = await import(pathToFileURL(path.join(root, ".ssr", "entry-server.js")).href);
const template = await readFile(path.join(dist, "index.html"), "utf8");
// Absolute address of the published site: social previews and canonical links need full URLs.
const site = (process.env.SITE_URL ?? "https://uxandai.github.io/launchme-website/").replace(/\/?$/, "/");
// In CI the workflow token lifts the GitHub API rate limit.
const auth = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};

let release = server.FALLBACK_RELEASE;
try {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  const github = (url, init) => fetch(url, { ...init, signal: controller.signal, headers: { ...(init?.headers ?? {}), ...auth, "User-Agent": "launchme-www" } });
  release = await server.fetchRelease(github);
  release.number = await server.countReleases(github).catch(() => null);
  clearTimeout(timer);
  if (release.stars == null) release.stars = server.FALLBACK_RELEASE.stars;
  console.log(`release: ${release.tag} (${release.windows?.name ?? "no windows asset"}, ${release.linux?.name ?? "no linux asset"}, ${release.macos?.name ?? "no macos asset"}), stars ${release.stars}, release number ${release.number}`);
} catch (error) {
  console.warn("release: GitHub API unavailable, using the snapshot:", error.message);
}

const escape = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const address = (lang) => site + server.routePath(lang);

for (const lang of server.languages) {
  const { html, page, meta } = server.render(lang, release);
  const prefix = page.depth === 0 ? "./" : "../".repeat(page.depth);
  const hero = server.heroPreload(prefix);
  const head = [
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<link rel="canonical" href="${address(lang)}" />`,
    ...server.languages.map((other) => `<link rel="alternate" hreflang="${other}" href="${address(other)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${address("en")}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    `<meta property="og:url" content="${address(lang)}" />`,
    `<meta property="og:site_name" content="launchme" />`,
    `<meta property="og:locale" content="${lang === "pl" ? "pl_PL" : "en_US"}" />`,
    `<meta property="og:locale:alternate" content="${lang === "pl" ? "en_US" : "pl_PL"}" />`,
    `<meta property="og:image" content="${site}og.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(meta.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="icon" type="image/png" sizes="32x32" href="${prefix}favicon-32.png" />`,
    `<link rel="apple-touch-icon" href="${prefix}apple-touch-icon.png" />`,
    `<link rel="manifest" href="${prefix}manifest.webmanifest" />`,
    `<link rel="preload" as="image" imagesrcset="${hero.srcset}" imagesizes="${hero.sizes}" fetchpriority="high" />`,
  ].join("\n    ");
  const data = JSON.stringify({ page, release }).replace(/</g, "\\u003c");
  // Replacements are functions: a "$" in the page must stay a "$".
  let out = template
    .replace('<html lang="en"', `<html lang="${lang}"`)
    .replace("<title>launchme</title>", () => `<title>${escape(meta.title)}</title>`)
    .replace("<!--head-->", () => head)
    .replace("<!--app-->", () => html)
    .replace("<!--page-data-->", () => `<script>window.__LAUNCHME__=${data}</script>`);
  if (page.depth > 0) out = out.replaceAll('"./assets/', `"${prefix}assets/`).replaceAll('"./favicon.svg"', `"${prefix}favicon.svg"`);
  await write(path.join(server.routePath(lang), "index.html"), out);
  await write(path.join(server.routePath(lang), "v2", "index.html"), redirect(lang));
}

function redirect(lang) {
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <title>launchme</title>
    <link rel="canonical" href="${address(lang)}" />
    <meta http-equiv="refresh" content="0; url=../" />
  </head>
  <body><a href="../">launchme</a></body>
</html>
`;
}

async function write(file, text) {
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, text, "utf8");
  console.log("wrote", path.relative(root, target), `${Math.round(text.length / 1024)} KB`);
}

await rm(path.join(root, ".ssr"), { recursive: true, force: true });
