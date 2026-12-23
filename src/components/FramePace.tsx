import { useEffect, useRef, useState } from "react";
import { usePage } from "../lib/page";
import { panelOf, Segments } from "./Segments";

type Mode = "free" | "even" | "quick";
const FRAMES = 72;
const W = 720;
const LINE = 200;

// A made-up but repeatable run of frame times in milliseconds: what each mode does to the same scene.
const noise = (i: number) => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
const runs: Record<Mode, number[]> = {
  free: Array.from({ length: FRAMES }, (_, i) => 11 + noise(i) * 6 + Math.sin(i / 7) * 2.5 + (i % 23 === 14 ? 17 : i % 17 === 5 ? 9 : 0)),
  even: Array.from({ length: FRAMES }, (_, i) => 16.7 + (noise(i) - 0.5) * 0.25),
  quick: Array.from({ length: FRAMES }, (_, i) => 16.7 + (noise(i + 90) - 0.5) * 1.8),
};

const y = (ms: number) => LINE - 14 - (ms / 38) * (LINE - 28);
const line = (run: number[]) => run.map((ms, i) => `${i ? "L" : "M"}${((i / (FRAMES - 1)) * W).toFixed(1)} ${y(ms).toFixed(1)}`).join("");
/** One mark for each frame, as far from the last one as the frame took. */
const marks = (run: number[]) => {
  const total = run.reduce((sum, ms) => sum + ms, 0);
  let at = 0;
  return run.map((ms) => ((at += ms) / total) * W);
};

export function FramePace() {
  const { t } = usePage();
  const { modes } = t.pace;
  const [mode, setMode] = useState<Mode>("even");
  const [run, setRun] = useState(runs.even);
  const drawn = useRef(run);

  // The line bends from one mode into the other.
  useEffect(() => {
    const from = drawn.current;
    const to = runs[mode];
    if (from === to) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const part = still ? 1 : Math.min(1, (now - started) / 650);
      const eased = 1 - (1 - part) ** 3;
      drawn.current = part === 1 ? to : from.map((ms, i) => ms + (to[i] - ms) * eased);
      setRun(drawn.current);
      if (part < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [mode]);

  const ids = Object.keys(modes) as Mode[];
  return (
    <div className="pace">
      <Segments name="pace" label={t.pace.switchLabel} items={ids.map((id) => ({ id, name: modes[id].name }))} value={mode} onChange={setMode} />
      <div {...panelOf("pace", mode)}>
        <div className="pace-card" data-mode={mode}>
          <p className="pace-label">{t.pace.time}</p>
          <svg viewBox={`0 0 ${W} ${LINE}`} preserveAspectRatio="none" aria-hidden>
            <path className="target" d={`M0 ${y(16.7)}H${W}`} />
            <path className="times" d={line(run)} />
          </svg>
          <p className="pace-label">{t.pace.shown}</p>
          <svg className="marks" viewBox={`0 0 ${W} 40`} preserveAspectRatio="none" aria-hidden>
            <path d={marks(run).map((x) => `M${x.toFixed(1)} 0V40`).join("")} />
          </svg>
        </div>
        <div className="captions">
          {ids.map((id) => (
            <p key={id} data-on={id === mode || undefined}>
              {modes[id].text}
            </p>
          ))}
        </div>
      </div>
      <p className="hint">{t.pace.hint}</p>
    </div>
  );
}
