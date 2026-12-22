import { useRef, type KeyboardEvent } from "react";

export type Segment<T extends string> = { id: T; name: string };

/** The launcher's pill switch. Arrow keys move along it, as a pad would. */
export function Segments<T extends string>({
  name,
  label,
  items,
  value,
  onChange,
}: {
  /** Prefix of the tab ids; the panel it controls is `${name}-panel`. */
  name: string;
  label: string;
  items: Segment<T>[];
  value: T;
  onChange: (id: T) => void;
}) {
  const buttons = useRef<Partial<Record<T, HTMLButtonElement | null>>>({});
  const onKeyDown = (event: KeyboardEvent) => {
    const index = items.findIndex((item) => item.id === value);
    const last = items.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : -1;
    if (next < 0) return;
    event.preventDefault();
    onChange(items[next].id);
    buttons.current[items[next].id]?.focus();
  };
  return (
    <div className="segments" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {items.map((item) => (
        <button
          key={item.id}
          ref={(node) => {
            buttons.current[item.id] = node;
          }}
          type="button"
          role="tab"
          id={`${name}-${item.id}`}
          aria-selected={item.id === value}
          aria-controls={`${name}-panel`}
          tabIndex={item.id === value ? 0 : -1}
          onClick={() => onChange(item.id)}
        >
          {item.name}
        </button>
      ))}
    </div>
  );
}

/** Attributes of the element a `Segments` switches. */
export const panelOf = (name: string, value: string) => ({
  role: "tabpanel",
  id: `${name}-panel`,
  "aria-labelledby": `${name}-${value}`,
});
