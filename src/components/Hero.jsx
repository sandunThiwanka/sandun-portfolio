import { ArrowUpRight } from "lucide-react";
import { useContent } from "../context/ContentContext";
import "../styles/hero.css";

export default function Hero() {
  const { content } = useContent();
  const { title, description, ctaLabel, ctaHref, image, imageAlt } = content.hero;
  const [firstWord, ...remainingWords] = title.trim().split(/\s+/);
  const usePortraitSizes = image === "/images/sandun-hero.webp" || image === "/images/sandun-960.webp";

  return (
    <section id="home" className="portfolio-hero" aria-labelledby="portfolio-title">
      <div className="portfolio-hero__frame">
        <div className="portfolio-hero__intro">
          <p className="portfolio-hero__name">{content.site.name}</p>
          <h1 className="portfolio-hero__role" id="portfolio-title">
            {firstWord} <span>{remainingWords.join(" ")}</span>
          </h1>
          <p className="portfolio-hero__description">{description}</p>
          <div className="portfolio-hero__actions">
            <a className="portfolio-hero__contact" href={ctaHref || content.site.ctaHref}>
              {ctaLabel || content.site.ctaLabel}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="portfolio-hero__work" href="#projects">View work</a>
          </div>
        </div>
        <div className="portfolio-hero__art">
          <img
            className="portfolio-hero__portrait"
            src={usePortraitSizes ? "/images/sandun-960.webp" : image}
            srcSet={usePortraitSizes
              ? "/images/sandun-640.webp 640w, /images/sandun-960.webp 960w, /images/sandun-1254.webp 1254w"
              : undefined}
            sizes={usePortraitSizes ? "(max-width: 699px) min(90vw, 25rem), min(49vw, 49rem)" : undefined}
            alt={imageAlt}
            fetchpriority="high"
          />
        </div>
      </div>
    </section>
  );
}
