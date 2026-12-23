import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { dictionaries, routeDepth, type Lang } from "./lib/page";
import type { Release } from "./lib/release";

export const languages: Lang[] = ["en", "pl"];

export function render(lang: Lang, release: Release) {
  const page = { lang, depth: routeDepth(lang) };
  const html = renderToString(
    <StrictMode>
      <App page={page} release={release} />
    </StrictMode>,
  );
  return { html, page, meta: dictionaries[lang].meta };
}

export { routePath } from "./lib/page";
export { heroPreload } from "./lib/pictures";
export { countReleases, fetchRelease, FALLBACK_RELEASE } from "./lib/release";
