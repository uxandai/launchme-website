import type { ReactNode } from "react";
import { FrozenGames } from "../components/FrozenGames";
import { usePage } from "../lib/page";

export function Freeze() {
  const { t } = usePage();
  return (
    <section className="split flip">
      <div className="copy">
        <h2>{t.freeze.title}</h2>
        <p>{t.freeze.text}</p>
        <p>{t.freeze.limits}</p>
      </div>
      <FrozenGames />
    </section>
  );
}

function Cell({ name, title, text, children }: { name: string; title: string; text: string; children: ReactNode }) {
  return (
    <li className={`cell ${name}`}>
      <div className="cell-text">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      {children}
    </li>
  );
}

export function Extras() {
  const { t, asset, lang } = usePage();
  const { items } = t.extras;
  const img = (file: string) => asset(`img/extras/${file}.webp`);
  const calendar = (width: number) => asset(`img/${lang === "pl" ? "pl/" : ""}extras/calendar-${width}.webp`);
  return (
    <section className="wide">
      <div className="copy">
        <h2>{t.extras.title}</h2>
      </div>
      <ul className="bento">
        <Cell name="trailers" {...items.trailers}>
          <img className="art" src={img("trailer-820")} srcSet={`${img("trailer-820")} 820w, ${img("trailer-1640")} 1640w`} sizes="(min-width: 900px) 820px, 100vw" width="1640" height="924" alt="" loading="lazy" decoding="async" />
          <span className="player" aria-hidden>
            <svg viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" /></svg>
            <i />
          </span>
        </Cell>
        <Cell name="assistant" {...items.assistant}>
          <div className="talk">
            <p>{items.assistant.ask}</p>
            <img src={img("assistant-560")} width="560" height="560" alt={items.assistant.alt} loading="lazy" decoding="async" />
          </div>
        </Cell>
        <Cell name="saves" {...items.saves}>
          <ul className="copies" aria-hidden>
            {items.saves.copies.map((copy) => (
              <li key={copy}>
                <svg viewBox="0 0 16 16"><path d="M2.5 1h9L15 4.5V13.5A1.5 1.5 0 0 1 13.5 15h-11A1.5 1.5 0 0 1 1 13.5v-11A1.5 1.5 0 0 1 2.5 1zM4.5 2.5v3.5h6V2.5zM8 8.2a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6z" fillRule="evenodd" /></svg>
                {copy}
              </li>
            ))}
            <li className="restore">{items.saves.restore}</li>
          </ul>
        </Cell>
        <Cell name="emulation" {...items.emulation}>
          <img className="shelf" src={img("consoles-1222")} srcSet={`${img("consoles-700")} 700w, ${img("consoles-1222")} 1222w`} sizes="(min-width: 900px) 520px, 90vw" width="1222" height="608" alt={items.emulation.alt} loading="lazy" decoding="async" />
        </Cell>
        <Cell name="music" {...items.music}>
          <div className="playing" aria-hidden>
            <img src={img("soundtrack-320")} width="320" height="320" alt="" loading="lazy" decoding="async" />
            <span>{Array.from({ length: 20 }, (_, bar) => <i key={bar} style={{ height: `${28 + ((bar * 37) % 11) * 6.5}%`, animationDelay: `${-((bar * 53) % 17) / 8}s` }} />)}</span>
          </div>
        </Cell>
        <Cell name="pads" {...items.pads}>
          <svg className="pad" viewBox="0 0 220 130" aria-hidden>
            <path d="M58 14h104c26 0 40 22 47 58 6 32-3 50-20 50-15 0-22-13-32-26H63c-10 13-17 26-32 26-17 0-26-18-20-50C18 36 32 14 58 14z" />
            <circle cx="60" cy="48" r="15" /><circle className="stick" cx="60" cy="48" r="8" />
            <circle cx="135" cy="76" r="15" /><circle cx="135" cy="76" r="8" />
            <circle cx="160" cy="34" r="6" /><circle className="press" cx="160" cy="62" r="6" /><circle cx="146" cy="48" r="6" /><circle cx="174" cy="48" r="6" />
            <path d="M80 62h10v9h9v10h-9v9H80v-9h-9V71h9z" />
          </svg>
        </Cell>
        <Cell name="profiles" {...items.profiles}>
          <ul className="people" aria-hidden>
            {["wizard", "dragon", "owl"].map((face, i) => (
              <li key={face} className={face}>
                <span><img src={img(`face-${face}`)} width="96" height="96" alt="" loading="lazy" decoding="async" /></span>
                {items.profiles.people[i]}
              </li>
            ))}
          </ul>
        </Cell>
        <Cell name="news" {...items.news}>
          <img className="shelf" src={calendar(1504)} srcSet={`${calendar(800)} 800w, ${calendar(1504)} 1504w`} sizes="(min-width: 900px) 760px, 100vw" width="1504" height="568" alt={items.news.alt} loading="lazy" decoding="async" />
        </Cell>
      </ul>
    </section>
  );
}
