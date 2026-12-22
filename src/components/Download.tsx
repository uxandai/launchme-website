import { usePage } from "../lib/page";
import { formatSize, type Asset, type Release } from "../lib/release";

export type Os = "windows" | "linux" | "macos";

export const mainAsset = (release: Release, os: Os): Asset | null =>
  (os === "windows" ? (release.windowsSetup ?? release.windows) : os === "linux" ? release.linux : release.macos) ?? null;

const SYSTEMS: Os[] = ["windows", "linux", "macos"];

/**
 * The hero's button. A variant for every system is in the page and CSS shows the visitor's one:
 * the script in index.html names the system on <html data-os> before the first paint.
 * A phone, or a system this release has no file for, gets a link to the download section.
 */
export function DownloadButton() {
  const { t, release } = usePage();
  const available = SYSTEMS.filter((os) => mainAsset(release, os));
  const facts = (asset?: Asset | null) => [`${t.get.version} ${release.version}`, formatSize(asset?.size), t.hero.free].filter(Boolean);
  return (
    <div className="download">
      {SYSTEMS.map((os) => {
        const asset = mainAsset(release, os);
        return (
          <div key={os} data-for={os}>
            <a className="button" href={asset?.url ?? "#download"}>
              {asset ? t.hero.download[os] : t.hero.download.other}
            </a>
            <ul className="facts">
              {facts(asset).map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        );
      })}
      <div data-for="other">
        <a className="button" href="#download">
          {t.hero.download.other}
        </a>
        <ul className="facts">
          {facts().map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
      <p className="also">
        {t.hero.also}{" "}
        {available.map((os) => (
          <a key={os} data-not={os} href={mainAsset(release, os)!.url}>
            {t.get[os].name}
          </a>
        ))}
      </p>
    </div>
  );
}

function File({ asset, name, main = false }: { asset?: Asset | null; name: string; main?: boolean }) {
  if (!asset) return null;
  return (
    <a className={main ? "button quiet" : "file"} href={asset.url}>
      {name} <small>{formatSize(asset.size)}</small>
    </a>
  );
}

export function Systems({ macOpenUrl }: { macOpenUrl: string }) {
  const { t, release } = usePage();
  const { windows, linux, macos } = t.get;
  return (
    <ul className="systems">
      <li data-system="windows">
        <h3>{windows.name}</h3>
        <p>{windows.text}</p>
        <File main asset={release.windowsSetup} name={t.get.installer} />
        <File main={!release.windowsSetup} asset={release.windows} name={t.get.zip} />
      </li>
      <li data-system="linux">
        <h3>{linux.name}</h3>
        <p>{linux.text}</p>
        <File main asset={release.linux} name={t.get.appimage} />
      </li>
      <li data-system="macos">
        <h3>{macos.name}</h3>
        <p>{macos.text}</p>
        {release.macos ? (
          <>
            <File main asset={release.macos} name={t.get.macZip} />
            <p className="aside">
              {macos.why} <a href={macOpenUrl}>{macos.open}</a>
            </p>
          </>
        ) : (
          <p className="aside">{macos.soon}</p>
        )}
      </li>
    </ul>
  );
}
