import type { Lang } from "./page";

// Screenshots in public/img: <name>-<width>.webp, plus <name>-glow.webp, a tiny blurred copy
// used as the light a picture throws on the page.
// A phone shows a taller cut of a wide picture: `phone` is where that cut starts (0 left, 100 right).
// `spoken`: the app's own words fill the picture, so the Polish page has its own copy in public/img/pl.
type Picture = { w: number; h: number; widths: readonly number[]; phone?: number; spoken?: boolean };
const all = {
  mist: { w: 2560, h: 1440, widths: [800, 1600, 2560], phone: 0 },
  window: { w: 1600, h: 850, widths: [800, 1600], phone: 0 },
  "list-plus": { w: 1600, h: 900, widths: [800, 1600], phone: 0 },
  blades: { w: 1600, h: 900, widths: [800, 1600], phone: 0, spoken: true },
  psfive: { w: 1600, h: 900, widths: [800, 1600], phone: 0 },
  flix: { w: 1600, h: 900, widths: [800, 1600], phone: 0, spoken: true },
  xmb: { w: 1600, h: 900, widths: [800, 1600], phone: 0 },
  metro: { w: 1600, h: 900, widths: [800, 1600], phone: 9 },
  glassy: { w: 1600, h: 900, widths: [800, 1600], phone: 0, spoken: true },
  strips: { w: 1600, h: 900, widths: [800, 1600], phone: 0, spoken: true },
  catalogue: { w: 1600, h: 900, widths: [800, 1600], phone: 0, spoken: true },
  wall: { w: 1600, h: 900, widths: [800, 1600], phone: 0, spoken: true },
  album: { w: 1600, h: 900, widths: [800, 1600], phone: 0, spoken: true },
  coverflow: { w: 1600, h: 900, widths: [800, 1600], phone: 50, spoken: true },
  bigbox: { w: 1600, h: 900, widths: [800, 1600], phone: 30, spoken: true },
  stage: { w: 1600, h: 900, widths: [800, 1600], phone: 0, spoken: true },
  overview: { w: 1600, h: 900, widths: [800, 1600], phone: 0, spoken: true },
  game: { w: 1600, h: 900, widths: [800, 1600] },
  launchers: { w: 1600, h: 894, widths: [800, 1600], phone: 39, spoken: true },
  deals: { w: 1600, h: 894, widths: [800, 1600], phone: 39, spoken: true },
  recomps: { w: 1600, h: 894, widths: [800, 1600], phone: 22, spoken: true },
  switch: { w: 1600, h: 894, widths: [800, 1600], phone: 39, spoken: true },
  "downloads-dark": { w: 1480, h: 600, widths: [800, 1480], phone: 2, spoken: true },
  "downloads-light": { w: 1480, h: 600, widths: [800, 1480], phone: 2, spoken: true },
  phone: { w: 1400, h: 980, widths: [800, 1400], spoken: true },
  friends: { w: 730, h: 464, widths: [730], spoken: true },
} as const;

export type PictureId = keyof typeof all;
export const pictures: Record<PictureId, Picture> = all;

/** How wide the pictures are drawn; on a phone the taller cut makes them wider than the screen. */
export const WIDE = "(min-width: 1320px) 1240px, (min-width: 600px) 94vw, 165vw";
export const HALF = "(min-width: 1320px) 700px, (min-width: 900px) 56vw, (min-width: 600px) 94vw, 165vw";

export const src = (id: PictureId, width: number | "glow", lang: Lang) => `img/${lang === "pl" && pictures[id].spoken ? "pl/" : ""}${id}-${width}.webp`;

export const srcSet = (id: PictureId, lang: Lang, asset: (path: string) => string) =>
  pictures[id].widths.map((width) => `${asset(src(id, width, lang))} ${width}w`).join(", ");

export const heroPreload = (prefix: string) => ({ srcset: srcSet("mist", "en", (path) => prefix + path), sizes: WIDE });
