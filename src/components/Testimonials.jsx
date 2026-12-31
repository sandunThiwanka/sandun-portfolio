import { Quote } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { LiquidCard, Reveal, SectionHeader } from "./Reveal";

/**
 * Testimonials section rendering feedback cards.
 */
export default function Testimonials() {
  const { content } = useContent();
  const { eyebrow, title, items } = content.testimonials;

  if (!items.length) return null;

  return (
    <section
      id="testimonials"
      className="border-t border-text/[0.08] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow={eyebrow} title={title} />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <LiquidCard className="h-full rounded-[24px] border border-text/[0.08] bg-text/[0.04] p-7 transition-colors duration-300 hover:border-accent/40 hover:shadow-accent-glow">
                <blockquote className="flex h-full flex-col justify-between">
                  <div>
                    <Quote
                      className="card-emphasis h-6 w-6 text-accent transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <p className="mt-5 text-[15px] leading-relaxed text-text/80 sm:text-base">
                      “{item.quote}”
                    </p>
                  </div>

                  <footer className="mt-7 border-t border-text/[0.08] pt-5">
                    <p className="font-heading text-base font-bold text-text">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-sm text-text/60">{item.role}</p>
                  </footer>
                </blockquote>
              </LiquidCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
