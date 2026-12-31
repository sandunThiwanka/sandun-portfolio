import { useContent } from "../context/ContentContext";
import Button from "./Button";
import { Reveal } from "./Reveal";

/**
 * Full-width rounded CTA banner with dotted grid and breathing electric-blue glow.
 */
export default function CTA() {
  const { content } = useContent();
  const { eyebrow, title, description, buttonLabel, buttonHref } = content.cta;

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="cta-panel relative overflow-hidden rounded-[32px] border border-text/[0.08] bg-bg px-6 py-14 text-center sm:px-12 sm:py-20 lg:rounded-[48px] lg:py-24">
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="font-heading text-base font-semibold text-accent sm:text-lg">
                {eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-text">
                {title}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-text/70 sm:text-[17px]">
                {description}
              </p>
              <div className="mt-8 flex justify-center">
                <Button href={buttonHref} variant="primary">
                  {buttonLabel}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
