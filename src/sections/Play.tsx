import { DualSense } from "../components/DualSense";
import { FramePace } from "../components/FramePace";
import { Screen } from "../components/Screen";
import { usePage } from "../lib/page";
import { HALF } from "../lib/pictures";

export function Pace() {
  const { t } = usePage();
  return (
    <section className="split flip pacing">
      <div className="copy">
        <h2>{t.pace.title}</h2>
        <p>{t.pace.text}</p>
        <p>{t.pace.own}</p>
        <p className="where">{t.pace.where}</p>
      </div>
      <FramePace />
    </section>
  );
}

export function Sense() {
  const { t } = usePage();
  return (
    <section className="wide">
      <div className="copy">
        <h2>{t.sense.title}</h2>
        <p>{t.sense.text}</p>
      </div>
      <DualSense />
      <p className="where">{t.sense.where}</p>
    </section>
  );
}

export function Phone() {
  const { t } = usePage();
  return (
    <section className="split">
      <div className="copy">
        <h2>{t.phone.title}</h2>
        <p>{t.phone.text}</p>
        <p>{t.phone.game}</p>
        <p className="where">{t.phone.where}</p>
      </div>
      <Screen shots={[{ id: "phone", alt: t.phone.alt }]} sizes={HALF} />
    </section>
  );
}
