import { useContent } from "../context/ContentContext";
import Button from "./Button";
import { LiquidCard, Reveal, SectionHeader } from "./Reveal";

/**
 * About section ("Behind the Designs") with bio, CTA, 3 tall rounded image cards,
 * and a sample stats strip.
 */
export default function About() {
  const { content } = useContent();
  const { eyebrow, title, description, subtext, ctaLabel, ctaHref, images, stats } =
    content.about;

  return (
    <section
      id="about"
      className="border-t border-text/[0.08] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow={eyebrow} title={title}>
          <div className="space-y-5">
            <p className="text-[15px] leading-relaxed text-text/70 sm:text-[17px]">
              {description}
            </p>
            <p className="text-sm leading-relaxed text-text/60">{subtext}</p>
            <div className="pt-1">
              <Button href={ctaHref} variant="secondary">
                {ctaLabel}
              </Button>
            </div>
          </div>
        </SectionHeader>

        {/* 3 tall rounded image cards */}
        <div className={images.length ? "mt-14 grid grid-cols-1 gap-6 md:grid-cols-3" : "hidden"}>
          {images.map((item, idx) => (
            <Reveal key={item.src} delay={idx * 0.08}>
              <LiquidCard className="rounded-[24px] border border-text/[0.08] bg-text/[0.04] transition-colors duration-300 hover:border-accent/40 hover:shadow-accent-glow">
                <figure>
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="card-image h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between border-t border-text/[0.08] px-5 py-4 text-sm font-medium text-text/80">
                    <span>{item.caption}</span>
                    <span
                      className="h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150"
                      aria-hidden="true"
                    />
                  </figcaption>
                </figure>
              </LiquidCard>
            </Reveal>
          ))}
        </div>

        {/* Stats strip */}
        <Reveal delay={0.15} className="mt-10">
          <div className="grid grid-cols-1 divide-y divide-text/[0.08] rounded-[24px] border border-text/[0.08] bg-text/[0.04] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((stat) => (
              <div key={stat.label} className="px-6 py-6 sm:px-8 sm:py-7">
                <p className="font-heading text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-medium text-text/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
