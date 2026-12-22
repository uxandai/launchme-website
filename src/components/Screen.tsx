import { usePage } from "../lib/page";
import { pictures, src, srcSet, WIDE, type PictureId } from "../lib/pictures";

export type Shot = { id: PictureId; alt: string; /** Drawn as a window on a desk, not full screen. */ floating?: boolean };

/** Screenshots stacked in one frame; the chosen one fades in, and so does its light behind the frame. */
export function Screen({ shots, value, eager = false, sizes = WIDE }: { shots: Shot[]; value?: PictureId; eager?: boolean; sizes?: string }) {
  const { asset, lang } = usePage();
  const active = value ?? shots[0].id;
  const { w, h, phone } = pictures[shots[0].id];
  return (
    <div className={phone === undefined ? "screen" : "screen cut"} style={{ aspectRatio: `${w} / ${h}` }}>
      {shots.map(({ id }) => (
        <img key={id} className="glow" data-on={id === active || undefined} src={asset(src(id, "glow", lang))} alt="" aria-hidden loading={eager ? "eager" : "lazy"} />
      ))}
      <div className="glass">
        {shots.map(({ id, alt, floating }, index) => {
          const picture = pictures[id];
          const on = id === active;
          return (
            <div key={id} className={floating ? "shot floating" : "shot"} data-on={on || undefined} aria-hidden={on ? undefined : true}>
              <img
                src={asset(src(id, picture.widths[1] ?? picture.widths[0], lang))}
                srcSet={srcSet(id, lang, asset)}
                sizes={sizes}
                width={picture.w}
                height={picture.h}
                alt={alt}
                loading={eager && index === 0 ? "eager" : "lazy"}
                fetchPriority={eager && index === 0 ? "high" : "auto"}
                decoding="async"
                style={{ objectPosition: `${picture.phone ?? 50}% 50%` }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
