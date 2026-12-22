# launchme website

The landing page of [launchme](https://github.com/uxandai/launchme) at https://uxandai.github.io/launchme-website/: one page in English (`/`) and Polish (`/pl/`), React + Vite, prerendered to static HTML. No JavaScript runs on the server. `/v2/` and `/pl/v2/`, an older second layout, redirect to it.

`.github/workflows/pages.yml` builds and publishes it on every push to `main` and once a day. The build reads the newest launchme release from the GitHub API, so the download buttons, version and date update by themselves; after a release, `release.ps1 site` in the launchme repo rewrites `FALLBACK_RELEASE` (`src/lib/release.ts`), and pushing it here rebuilds the page at once.

## Work on it

```
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/, the same as the workflow
npm run preview    # serves dist/ on http://localhost:4173
```

- Texts: `src/content/en.ts` and `src/content/pl.ts`.
- Sections, in the order of the page: `src/App.tsx`.
- Download buttons: a script in `index.html` names the visitor's system before the first paint and the styles show its button. A system without a file in the release gets no button. The Mac file is the asset ending in `macos-arm64.zip`.

## Pictures (committed, the workflow doesn't make them)

- Screenshots: `public/img/<name>-<width>.webp` and `<name>-glow.webp`, a 48 px blurred copy used as the light around the picture. Sizes, and the part a phone shows, are in `src/lib/pictures.ts`. Pictures marked `spoken` have a Polish copy in `public/img/pl/`.
- `public/img/extras/`: art for the frozen games and the grid of extras: crops of the launcher's own screenshots, one of its assistant characters, and store art of the games named on the page.
- The store marks in `src/lib/stores.ts` are the launcher's own (`src/ui/brand_icons.cpp`, mostly Simple Icons).
- `npm run icons`: `og.jpg`, PNG icons and the web manifest, rendered with Edge (`CHANNEL=chrome` for Chrome, `BROWSER=<path>` for another Chromium).
