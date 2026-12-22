import { createContext, useContext, type ReactNode } from "react";
import { en, type Dict } from "../content/en";
import { pl } from "../content/pl";
import type { Release } from "./release";

export type Lang = "en" | "pl";

export type PageInfo = {
  lang: Lang;
  /** Folder depth of the page below the site root (0 = /index.html, 1 = /pl/index.html). */
  depth: number;
};

export type PageValue = PageInfo & {
  t: Dict;
  release: Release;
  asset: (path: string) => string;
  href: (lang: Lang) => string;
};

// Polish typography: a one-letter word never ends a line.
function bindShortWords<T>(value: T): T {
  if (typeof value === "string") return value.replace(/(^|[\s(])([aiouwzAIOUWZ]) /g, "$1$2\u00a0") as T;
  if (Array.isArray(value)) return value.map(bindShortWords) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, bindShortWords(inner)])) as T;
  return value;
}

export const dictionaries: Record<Lang, Dict> = { en, pl: bindShortWords(pl) };

export const routePath = (lang: Lang) => (lang === "pl" ? "pl/" : "");
export const routeDepth = (lang: Lang) => (lang === "pl" ? 1 : 0);

export function makePage(info: PageInfo, release: Release, dev = false): PageValue {
  const root = dev ? "/" : info.depth === 0 ? "./" : "../".repeat(info.depth);
  return {
    ...info,
    t: dictionaries[info.lang],
    release,
    asset: (path) => root + path,
    href: (lang) => root + routePath(lang),
  };
}

const PageContext = createContext<PageValue | null>(null);

export function PageProvider({ value, children }: { value: PageValue; children: ReactNode }) {
  return <PageContext.Provider value={value}>{children}</PageContext.Provider>;
}

export function usePage(): PageValue {
  const value = useContext(PageContext);
  if (!value) throw new Error("PageProvider missing");
  return value;
}
