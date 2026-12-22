import { useState } from "react";
import { DownloadButton } from "../components/Download";
import { LogoSymbol } from "../components/Logo";
import { Screen } from "../components/Screen";
import { StoreRow } from "../components/StoreRow";
import { panelOf, Segments } from "../components/Segments";
import { usePage } from "../lib/page";

export function Hero() {
  const { t } = usePage();
  const [face, setFace] = useState<"mist" | "window">("mist");
  return (
    <section className="hero">
      <h1>
        <LogoSymbol />
        launchme
      </h1>
      <p className="lead">{t.hero.lead}</p>
      <StoreRow />
      <DownloadButton />
      <div className="hero-screen">
        <Segments
          name="face"
          label={t.hero.switchLabel}
          items={[
            { id: "mist", name: t.hero.tv },
            { id: "window", name: t.hero.window },
          ]}
          value={face}
          onChange={setFace}
        />
        <div {...panelOf("face", face)}>
          <Screen
            eager
            shots={[
              { id: "mist", alt: t.hero.tvAlt },
              { id: "window", alt: t.hero.windowAlt, floating: true },
            ]}
            value={face}
          />
        </div>
      </div>
    </section>
  );
}
