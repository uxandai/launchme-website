import { useState } from "react";
import { usePage } from "../lib/page";

export type PadPart = "triggers" | "haptics" | "speaker" | "mic" | "light";
export const padParts: PadPart[] = ["triggers", "haptics", "speaker", "mic", "light"];

/** What works in the pad: picking a line lights that part of the drawing. */
export function DualSense() {
  const { t } = usePage();
  const [part, setPart] = useState<PadPart>("triggers");
  return (
    <div className="sense" data-part={part}>
      <svg viewBox="20 24 600 390" aria-hidden>
        <g className="p-triggers">
          <path d="M112 100c0-26 8-46 24-54 18-9 46-12 62-6 12 5 17 15 18 30-38 2-72 10-104 30z" />
          <path d="M528 100c0-26-8-46-24-54-18-9-46-12-62-6-12 5-17 15-18 30 38 2 72 10 104 30z" />
        </g>
        <path className="body" d="M150 92c34-16 70-20 96-20h148c26 0 62 4 96 20 48 22 76 74 96 152 21 84 16 158-31 162-36 3-58-40-80-80-12-21-28-28-48-28H213c-20 0-36 7-48 28-22 40-44 83-80 80-47-4-52-78-31-162 20-78 48-130 96-152z" />
        <g className="p-haptics">
          <path d="M62 276c-8 40-6 78 12 96M86 268c-9 42-8 76 4 98M110 262c-8 34-9 60-3 84" />
          <path d="M578 276c8 40 6 78-12 96M554 268c9 42 8 76-4 98M530 262c8 34 9 60 3 84" />
        </g>
        <path className="touch" d="M236 80h168l-10 92c-1 9-7 14-16 14H262c-9 0-15-5-16-14z" />
        <path className="p-light" d="M226 82l11 94c1 6 3 10 7 14M414 82l-11 94c-1 6-3 10-7 14" />
        <circle className="well" cx="236" cy="246" r="40" /><circle cx="236" cy="246" r="26" />
        <circle className="well" cx="404" cy="246" r="40" /><circle cx="404" cy="246" r="26" />
        <path d="M138 126h22v24l-11 11-11-11zM138 208h22v-24l-11-11-11 11zM108 156h24l11 11-11 11h-24zM190 156h-24l-11 11 11 11h24z" />
        <circle cx="491" cy="131" r="14" /><circle cx="491" cy="203" r="14" /><circle cx="455" cy="167" r="14" /><circle cx="527" cy="167" r="14" />
        <g className="p-speaker">
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={295 + i * 10} cy="212" r="2.6" />)}
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={300 + i * 10} cy="221" r="2.6" />)}
          <path d="M284 236c20 12 52 12 72 0M272 250c28 18 68 18 96 0" />
        </g>
        <rect className="p-mic" x="304" y="274" width="32" height="9" rx="4.5" />
      </svg>
      <ul>
        {padParts.map((id) => (
          <li key={id}>
            <button type="button" aria-pressed={part === id} onClick={() => setPart(id)} onMouseEnter={() => setPart(id)}>
              <b>{t.sense.parts[id].name}</b>
              <span>{t.sense.parts[id].text}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
