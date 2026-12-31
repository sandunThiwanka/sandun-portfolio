import { useEffect, useRef, useState } from "react";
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
  const reduced = usePortfolioReducedMotion();
  const [playPreference, setPlayPreference] = useState(null);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const autoplay = tools.length > 1 && (playPreference ?? !reduced);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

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
    <section ref={sectionRef} className="tools-marquee" aria-labelledby="tool-marquee-title">
      <div className="tools-marquee__heading">
        <h3 id="tool-marquee-title">{label}</h3>
        {tools.length > 1 && (
          <button
            type="button"
            onClick={() => setPlayPreference(!autoplay)}
            aria-label={autoplay ? "Pause tool slider" : "Play tool slider"}
          >
            {autoplay ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
        )}
      </div>
      <div
        className="tools-marquee__viewport"
        data-autoplay={autoplay}
        data-visible={inView}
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
