import { usePage } from "../lib/page";
import { stores } from "../lib/stores";

/** Every store the library reads, named before the first picture. */
export function StoreRow() {
  const { t } = usePage();
  return (
    <ul className="stores" aria-label={t.hero.storesLabel}>
      {stores.map(({ name, view, path }) => (
        <li key={name}>
          <svg viewBox={view} aria-hidden>
            <path d={path} fillRule={name === "Amazon Games" ? "evenodd" : undefined} />
          </svg>
          {name}
        </li>
      ))}
    </ul>
  );
}
