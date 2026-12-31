import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePortfolioReducedMotion } from "../usePortfolioReducedMotion";

const toolLogos = {
  "adobe photoshop": "photoshop.svg",
  "adobe illustrator": "illustrator.svg",
  "adobe after effects": "after-effects.svg",
  "adobe premiere pro": "premiere.svg",
  affinity: "affinity.png",
  figma: "figma.svg",
  canva: "canva.svg",
};

export default function ToolsMarquee({ label, tools }) {
  const [paused, setPaused] = useState(false);
  const reduced = usePortfolioReducedMotion();
  const autoplay = !reduced && tools.length > 1;

  function renderTools() {
    return tools.map(({ name, code }, index) => {
      const logo = toolLogos[name.trim().toLowerCase()];
      return (
        <li key={index}>
          {logo ? (
            <img src={`/images/tools/${logo}`} alt="" width="48" height="48" />
          ) : (
            <span className="tools-marquee__initials" aria-hidden="true">{code}</span>
          )}
          <span>{name}</span>
        </li>
      );
    });
  }

  if (!tools.length) return null;
  return (
    <section className="tools-marquee" aria-labelledby="tool-marquee-title">
      <div className="tools-marquee__heading">
        <h3 id="tool-marquee-title">{label}</h3>
        {autoplay && (
          <button
            type="button"
            onClick={() => setPaused(value => !value)}
            aria-label={paused ? "Play tool slider" : "Pause tool slider"}
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        )}
      </div>
      <div
        className="tools-marquee__viewport"
        data-autoplay={autoplay}
        data-paused={paused}
        tabIndex={autoplay ? undefined : 0}
      >
        <div className="tools-marquee__track">
          <ul>{renderTools()}</ul>
          {autoplay && <ul aria-hidden="true">{renderTools()}</ul>}
        </div>
      </div>
    </section>
  );
}
