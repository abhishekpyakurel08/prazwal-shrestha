"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

type Level = {
  level: string;
  kanji: string;
  reading: string;
  meaning: string;
};

function StaticScene({ kanji, reading, meaning }: { kanji: string; reading: string; meaning: string }) {
  return (
    <div className="scene-fallback" aria-label={`${kanji}, ${reading}, meaning ${meaning}`}>
      <span className="fallback-kanji" aria-hidden="true">{kanji}</span>
    </div>
  );
}

const ParticleScene = dynamic(
  () => import("@/components/particle-scene").then((module) => module.ParticleScene),
  { ssr: false, loading: () => null }
);

export function HeroVisual({
  levels,
  cornerTop,
  cornerBottom
}: {
  levels: readonly Level[];
  cornerTop: string;
  cornerBottom: string;
}) {
  const [active, setActive] = useState(levels[0]);
  return (
    <div className="visual-panel">
      <div className="scene-stage">
        <StaticScene kanji={active.kanji} reading={active.reading} meaning={active.meaning} />
        <ParticleScene level={active} />
        <div className="scene-corner scene-corner-tl" aria-hidden="true">{cornerTop}</div>
        <div className="scene-corner scene-corner-br" aria-hidden="true">{cornerBottom}</div>
      </div>
      <div className="kanji-readout" aria-live="polite">
        <span className="kanji-reading">{active.reading}</span>
        <span className="readout-rule" />
        <span className="kanji-meaning">{active.meaning}</span>
      </div>
      <div className="level-switcher" role="group" aria-label="Choose a Japanese level">
        {levels.map((item) => (
          <button
            type="button"
            className={item.level === active.level ? "level-button is-active" : "level-button"}
            key={item.level}
            onClick={() => setActive(item)}
            aria-pressed={item.level === active.level}
          >
            {item.level}
          </button>
        ))}
      </div>
    </div>
  );
}
