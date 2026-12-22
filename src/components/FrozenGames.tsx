import { useState } from "react";
import { usePage } from "../lib/page";

const games = [
  { id: "witcher3", name: "The Witcher 3", at: "62% 50%" },
  { id: "silksong", name: "Hollow Knight: Silksong", at: "58% 50%" },
] as const;

/** Two games, one running and one frozen, as the launcher shows them: picking the frozen one swaps them. */
export function FrozenGames() {
  const { t, asset } = usePage();
  const [running, setRunning] = useState<string>("silksong");
  return (
    <div className="frozen">
      {games.map(({ id, name, at }) => {
        const on = running === id;
        return (
          <button key={id} type="button" data-on={on || undefined} aria-pressed={on} onClick={() => setRunning(id)}>
            <img src={asset(`img/extras/${id}-800.webp`)} srcSet={`${asset(`img/extras/${id}-800.webp`)} 800w, ${asset(`img/extras/${id}-1400.webp`)} 1400w`} sizes="(min-width: 1320px) 700px, (min-width: 900px) 56vw, 160vw" width="1400" height="452" alt="" loading="lazy" decoding="async" style={{ objectPosition: at }} />
            <span className="state">
              <svg viewBox="0 0 16 16" aria-hidden>
                {on ? <path d="M4 2.5v11l9.5-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
              </svg>
              {on ? t.freeze.running : t.freeze.suspended}
            </span>
            <b>{name}</b>
          </button>
        );
      })}
      <p className="hint">{t.freeze.hint}</p>
    </div>
  );
}
