import { ArrowRight } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { LiquidCard, Reveal, SectionHeader } from "./Reveal";

/**
 * Horizontal process row: Discover -> Concept -> Design -> Deliver.
 */
export default function Process() {
  const { content } = useContent();
  const { eyebrow, title, steps } = content.process;

  return (
    <section
      id="process"
      className="border-t border-text/[0.08] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow={eyebrow} title={title} />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.08}>
              <LiquidCard className="h-full rounded-[24px] border border-text/[0.08] bg-text/[0.04] p-6 transition-colors duration-300 hover:border-accent/40 hover:shadow-accent-glow sm:p-7">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="card-emphasis inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 font-heading text-xs font-bold text-accent transition-transform duration-300 group-hover:scale-110">
                        {item.step}
                      </span>
                      {idx < steps.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-text/30 transition-transform duration-300 group-hover:translate-x-1 lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-bold text-text">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-text/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </LiquidCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
