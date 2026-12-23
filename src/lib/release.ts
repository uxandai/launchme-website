import { useEffect, useState } from "react";

export const REPO = "uxandai/launchme";
export const GITHUB_URL = `https://github.com/${REPO}`;
export const RELEASES_URL = `${GITHUB_URL}/releases`;
export const LATEST_URL = `${GITHUB_URL}/releases/latest`;
export const CHANGELOG_URL = `${GITHUB_URL}/tree/main/changelog`;
export const ISSUES_URL = `${GITHUB_URL}/issues`;
export const SDK_URL = `${GITHUB_URL}/blob/main/docs/plugins/README.md`;
export const MAC_OPEN_URL = `${GITHUB_URL}#opening-the-app-it-is-not-signed-with-an-apple-developer-id`;
export const LICENSE_URL = `${GITHUB_URL}/blob/main/LICENSE`;
export const DISCORD_URL = "https://discord.gg/JrEwvwAMKu";

export type Asset = { name: string; size: number; url: string };
export type Release = {
  tag: string;
  version: string;
  date: string | null;
  url: string;
  /** The portable zip. */
  windows: Asset | null;
  windowsSetup?: Asset | null;
  linux: Asset | null;
  /** Missing until 0.9.20; the page hides its button without it. */
  macos?: Asset | null;
  stars: number | null;
  /** Which release of the launcher this is, counted when the page is built. */
  number?: number | null;
};

// Snapshot used when neither the build nor the browser can reach the GitHub API.
export const FALLBACK_RELEASE: Release = {
  tag: "v0.9.19",
  version: "0.9.19",
  date: "2026-12-21T09:31:06Z",
  url: `${GITHUB_URL}/releases/tag/v0.9.19`,
  windows: {
    name: "launchme-0.9.19-win64.zip",
    size: 24960137,
    url: `${GITHUB_URL}/releases/download/v0.9.19/launchme-0.9.19-win64.zip`,
  },
  windowsSetup: {
    name: "launchme-0.9.19-win64-setup.exe",
    size: 22863995,
    url: `${GITHUB_URL}/releases/download/v0.9.19/launchme-0.9.19-win64-setup.exe`,
  },
  linux: {
    name: "launchme-0.9.19-x86_64.AppImage",
    size: 206514680,
    url: `${GITHUB_URL}/releases/download/v0.9.19/launchme-0.9.19-x86_64.AppImage`,
  },
  stars: 49,
};

type GhAsset = { name: string; size: number; browser_download_url: string };
type GhRelease = { tag_name: string; published_at: string | null; html_url: string; assets: GhAsset[] };

export function releaseFromApi(release: GhRelease, stars: number | null): Release {
  const pick = (test: (name: string) => boolean): Asset | null => {
    const found = release.assets.find((asset) => test(asset.name.toLowerCase()));
    return found ? { name: found.name, size: found.size, url: found.browser_download_url } : null;
  };
  return {
    tag: release.tag_name,
    version: release.tag_name.replace(/^v/, ""),
    date: release.published_at,
    url: release.html_url,
    windows: pick((name) => name.endsWith(".zip") && /win(64|dows|-)/.test(name) && !name.includes("darwin")),
    windowsSetup: pick((name) => name.endsWith("setup.exe")),
    linux: pick((name) => name.endsWith(".appimage")),
    macos: pick((name) => name.endsWith("macos-arm64.zip")),
    stars,
  };
}

export async function fetchRelease(fetcher: typeof fetch = fetch): Promise<Release> {
  const headers = { Accept: "application/vnd.github+json" };
  const [latest, repo] = await Promise.all([
    fetcher(`https://api.github.com/repos/${REPO}/releases/latest`, { headers }),
    fetcher(`https://api.github.com/repos/${REPO}`, { headers }).catch(() => null),
  ]);
  if (!latest.ok) throw new Error(`GitHub API ${latest.status}`);
  const data = (await latest.json()) as GhRelease;
  let stars: number | null = null;
  if (repo && repo.ok) {
    const info = (await repo.json()) as { stargazers_count?: number };
    stars = typeof info.stargazers_count === "number" ? info.stargazers_count : null;
  }
  const release = releaseFromApi(data, stars);
  // A release that holds only a helper is not the launcher: keep what the page already has.
  if (!release.windows && !release.windowsSetup) throw new Error(`no launcher in ${data.tag_name}`);
  return release;
}

/** How many versions of the launcher are out: the helpers' own releases don't count. */
export async function countReleases(fetcher: typeof fetch = fetch): Promise<number> {
  let count = 0;
  for (let page = 1; ; ++page) {
    const answer = await fetcher(`https://api.github.com/repos/${REPO}/releases?per_page=100&page=${page}`, { headers: { Accept: "application/vnd.github+json" } });
    if (!answer.ok) throw new Error(`GitHub API ${answer.status}`);
    const list = (await answer.json()) as { tag_name: string; draft?: boolean }[];
    count += list.filter((release) => /^v\d/.test(release.tag_name) && !release.draft).length;
    if (list.length < 100) return count;
  }
}

const CACHE_KEY = "launchme-release-v3";

// The baked release renders first (also in the static HTML); the browser then asks GitHub for
// the newest one, so a new release shows up without rebuilding the site.
export function useLiveRelease(initial: Release): Release {
  const [release, setRelease] = useState(initial);
  useEffect(() => {
    let cancelled = false;
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as { at: number; release: Release };
        if (Date.now() - parsed.at < 30 * 60 * 1000) {
          setRelease(parsed.release);
          return;
        }
      }
    } catch {
      /* storage unavailable */
    }
    fetchRelease()
      .then((fresh) => {
        if (cancelled) return;
        const merged = { ...fresh, stars: fresh.stars ?? initial.stars, number: fresh.tag === initial.tag ? initial.number : null };
        setRelease(merged);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), release: merged }));
        } catch {
          /* ignore */
        }
      })
      .catch(() => {
        /* keep the baked release */
      });
    return () => {
      cancelled = true;
    };
  }, [initial]);
  return release;
}

export function formatSize(bytes: number | undefined | null): string {
  if (!bytes) return "";
  return `${Math.round(bytes / (1024 * 1024))} MB`;
}

export function formatDate(iso: string | null, lang: "en" | "pl"): string {
  if (!iso) return "";
  const date = new Date(iso);
  return date.toLocaleDateString(lang === "pl" ? "pl-PL" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
