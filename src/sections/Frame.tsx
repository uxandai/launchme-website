import { Systems } from "../components/Download";
import { LogoFull } from "../components/Logo";
import { usePage } from "../lib/page";
import { CHANGELOG_URL, DISCORD_URL, formatDate, GITHUB_URL, ISSUES_URL, LICENSE_URL, MAC_OPEN_URL, RELEASES_URL, SDK_URL } from "../lib/release";

export function Nav() {
  const { t, lang, href } = usePage();
  const other = lang === "en" ? "pl" : "en";
  return (
    <header className="nav">
      <a className="skip" href="#main">{t.nav.skip}</a>
      <a className="brand" href={href(lang)}>
        <LogoFull />
      </a>
      <nav aria-label={t.nav.label}>
        <a href={href(other)} hrefLang={other} lang={other} title={t.nav.languageLabel}>{t.nav.language}</a>
        <a className="roomy" href={DISCORD_URL}>Discord</a>
        <a className="roomy" href={GITHUB_URL}>GitHub</a>
        <a className="button small" href="#download">{t.nav.download}</a>
      </nav>
    </header>
  );
}

export function Get() {
  const { t, release, lang } = usePage();
  return (
    <section className="wide get" id="download">
      <div className="copy">
        <h2>{t.get.title}</h2>
        <p>
          {t.get.version} {release.version}
          {release.date ? `, ${formatDate(release.date, lang)}` : ""}
          {release.number ? `. ${t.get.number.replace("{n}", String(release.number))}` : ""}
        </p>
      </div>
      <Systems macOpenUrl={MAC_OPEN_URL} />
      <p className="note">
        {t.get.note} <a href={ISSUES_URL}>GitHub</a> {t.get.or} <a href={DISCORD_URL}>Discord</a>.
      </p>
    </section>
  );
}

export function Footer() {
  const { t, lang, href } = usePage();
  const { links } = t.footer;
  const other = lang === "en" ? "pl" : "en";
  return (
    <footer>
      <nav aria-label={t.footer.label}>
        <a href={GITHUB_URL}>{links.source}</a>
        <a href={RELEASES_URL}>{links.releases}</a>
        <a href={CHANGELOG_URL}>{links.changelog}</a>
        <a href={SDK_URL}>{links.sdk}</a>
        <a href={LICENSE_URL}>{links.license}</a>
        <a href={DISCORD_URL}>Discord</a>
        <a href={href(other)} hrefLang={other} lang={other}>{t.nav.language}</a>
      </nav>
      <p>{t.footer.legal}</p>
      <p>© 2026 uxandai</p>
    </footer>
  );
}
