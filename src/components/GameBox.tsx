import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { usePage } from "../lib/page";
import { Segments } from "./Segments";

const MEDIA = {
  disc: { art: "witcher3", game: "The Witcher 3", spine: "#1c1f24" },
  cartridge: { art: "mina", game: "Mina the Hollower", spine: "#4a1d5e" },
  card: { art: "silksong", game: "Hollow Knight: Silksong", spine: "#8d2f1c" },
  floppy: { art: "palecoins", game: "Pale Coins", spine: "#14606a" },
} as const;
type Medium = keyof typeof MEDIA;

const REST = { x: -6, y: 32 };

/** A game box in CSS 3D with the medium it came on, after the launcher's Big Box view. */
export function GameBox() {
  const { t, asset } = usePage();
  const [medium, setMedium] = useState<Medium>("disc");
  const [turn, setTurn] = useState(REST);
  const [held, setHeld] = useState(false);
  const from = useRef({ px: 0, py: 0, x: 0, y: 0 });
  const { art, game, spine } = MEDIA[medium];
  const poster = asset(`img/box/${art}.webp`);
  const label = asset(`img/box/${art}-label.webp`);

  const grab = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    from.current = { px: event.clientX, py: event.clientY, ...turn };
    setHeld(true);
  };
  const drag = (event: PointerEvent) => {
    if (!held) return;
    const { px, py, x, y } = from.current;
    setTurn({ x: Math.max(-24, Math.min(18, x - (event.clientY - py) * 0.2)), y: y + (event.clientX - px) * 0.5 });
  };
  const drop = () => setHeld(false);

  return (
    <div className="box-piece">
      <div {...{ role: "tabpanel", id: "media-panel", "aria-labelledby": `media-${medium}` }}>
        <div className="box-stage" onPointerDown={grab} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} data-held={held || undefined}>
          <img className="box-light" src={label} alt="" aria-hidden loading="lazy" />
          <div
            className="box"
            role="img"
            aria-label={`${t.boxes.boxAlt} ${game}, ${t.boxes.media[medium]}`}
            style={{ transform: `rotateX(${turn.x}deg) rotateY(${turn.y}deg)`, "--spine": spine } as CSSProperties}
          >
            <span className="face back">
              <img src={label} alt="" loading="lazy" draggable={false} />
              <b>{game}</b>
              <i />
              <i />
              <i />
            </span>
            <span className="face right" />
            <span className="face left"><b>{game}</b></span>
            <span className="face top" />
            <span className="face bottom" />
            <img className="face front" src={poster} alt="" loading="lazy" draggable={false} />
          </div>
          <div key={medium} className={`medium ${medium}`} aria-hidden>
            <img src={label} alt="" loading="lazy" draggable={false} />
          </div>
        </div>
      </div>
      <Segments
        name="media"
        label={t.boxes.switchLabel}
        items={(Object.keys(MEDIA) as Medium[]).map((id) => ({ id, name: t.boxes.media[id] }))}
        value={medium}
        onChange={setMedium}
      />
      <p className="hint">
        {t.boxes.hint}{" "}
        <button type="button" className="text-button" onClick={() => setTurn((now) => ({ x: REST.x, y: now.y + 180 }))}>
          {t.boxes.turn}
        </button>
      </p>
    </div>
  );
}
