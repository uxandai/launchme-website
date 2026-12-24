import { useState } from "react";
import { Screen } from "../components/Screen";
import { panelOf, Segments } from "../components/Segments";
import { usePage } from "../lib/page";
import { HALF } from "../lib/pictures";

const keys = <T extends object>(object: T) => Object.keys(object) as (keyof T & string)[];

export function Library() {
  const { t } = usePage();
  return (
    <section className="split library">
      <div className="copy">
        <h2>{t.library.title}</h2>
        <p>{t.library.text}</p>
        <p>{t.library.native}</p>
      </div>
      <Screen shots={[{ id: "list-plus", alt: t.library.alt }]} sizes={HALF} />
    </section>
  );
}

export function Looks() {
  const { t } = usePage();
  const { items } = t.looks;
  const [layout, setLayout] = useState<keyof typeof items>("blades");
  return (
    <section className="wide">
      <div className="copy">
        <h2>{t.looks.title}</h2>
        <p>{t.looks.text}</p>
      </div>
      <Segments name="layout" label={t.looks.switchLabel} items={keys(items).map((id) => ({ id, name: items[id].name }))} value={layout} onChange={setLayout} />
      <div {...panelOf("layout", layout)}>
        <Screen shots={keys(items).map((id) => ({ id, alt: items[id].alt }))} value={layout} />
      </div>
    </section>
  );
}

export function Shelves() {
  const { t } = usePage();
  const { items } = t.shelves;
  const [view, setView] = useState<keyof typeof items>("wall");
  return (
    <section className="wide">
      <div className="copy">
        <h2>{t.shelves.title}</h2>
        <p>{t.shelves.text}</p>
      </div>
      <Segments name="view" label={t.shelves.switchLabel} items={keys(items).map((id) => ({ id, name: items[id].name }))} value={view} onChange={setView} />
      <div {...panelOf("view", view)}>
        <Screen shots={keys(items).map((id) => ({ id, alt: items[id].alt }))} value={view} />
      </div>
    </section>
  );
}

export function Stores() {
  const { t } = usePage();
  const { items } = t.stores;
  const [tab, setTab] = useState<keyof typeof items>("deals");
  return (
    <section className="wide">
      <div className="copy">
        <h2>{t.stores.title}</h2>
      </div>
      <Segments name="store" label={t.stores.switchLabel} items={keys(items).map((id) => ({ id, name: items[id].name }))} value={tab} onChange={setTab} />
      <div {...panelOf("store", tab)}>
        <Screen shots={keys(items).map((id) => ({ id, alt: items[id].alt }))} value={tab} />
        {/* All the texts share one cell, so the page below doesn't jump. */}
        <div className="captions">
          {keys(items).map((id) => (
            <p key={id} data-on={id === tab || undefined}>
              {items[id].text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Downloads() {
  const { t } = usePage();
  const [scheme, setScheme] = useState<"downloads-dark" | "downloads-light">("downloads-dark");
  return (
    <section className="wide">
      <div className="copy">
        <h2>{t.downloads.title}</h2>
        <p>{t.downloads.text}</p>
      </div>
      <Segments
        name="scheme"
        label={t.downloads.switchLabel}
        items={[
          { id: "downloads-dark", name: t.downloads.dark },
          { id: "downloads-light", name: t.downloads.light },
        ]}
        value={scheme}
        onChange={setScheme}
      />
      <div {...panelOf("scheme", scheme)}>
        <Screen
          shots={[
            { id: "downloads-dark", alt: t.downloads.alt },
            { id: "downloads-light", alt: t.downloads.alt },
          ]}
          value={scheme}
        />
      </div>
    </section>
  );
}

export function Friends() {
  const { t } = usePage();
  return (
    <section className="split">
      <div className="copy">
        <h2>{t.friends.title}</h2>
        <p>{t.friends.text}</p>
      </div>
      <Screen shots={[{ id: "friends", alt: t.friends.alt }]} sizes={HALF} />
    </section>
  );
}

export function GamePage() {
  const { t } = usePage();
  return (
    <section className="wide">
      <div className="copy">
        <h2>{t.game.title}</h2>
      </div>
      <Screen shots={[{ id: "game", alt: t.game.alt }]} />
      <dl className="extras">
        {t.game.items.map((item) => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
