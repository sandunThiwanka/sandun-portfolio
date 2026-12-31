import { ArrowUpRight } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { LiquidCard, Reveal, SectionHeader } from "./Reveal";

/**
 * Selected Work section displaying large rounded project cards with image zoom
 * and a "View project →" hover overlay.
 */
export default function Projects() {
  const { content } = useContent();
  const { eyebrow, title, subtitle, viewLabel, items } = content.projects;

  return (
    <section
      id="projects"
      className="border-t border-text/[0.08] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow={eyebrow} title={title}>
          <p className="text-[15px] leading-relaxed text-text/70 sm:text-[17px]">
            {subtitle}
          </p>
        </SectionHeader>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <LiquidCard className="rounded-[24px] border border-text/[0.08] bg-text/[0.04] transition-colors duration-300 hover:border-accent/40 hover:shadow-accent-glow">
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="block"
                  aria-label={`${viewLabel} — ${project.title} (opens in a new tab)`}>
                  <div className="relative aspect-[808/632] w-full overflow-hidden bg-bg">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      className="card-image h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Subtle dark gradient + View project overlay */}
                    <div
                      className="project-link-overlay pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-bg/90 via-bg/20 to-transparent p-6 transition-opacity duration-300"
                      aria-hidden="true"
                    >
                      <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-heading text-xs font-semibold text-text shadow-accent-glow">
                        {viewLabel}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 border-t border-text/[0.08] p-6 sm:p-7">
                    <div>
                      <h3 className="card-title font-heading text-xl font-bold tracking-tight text-text transition-colors group-hover:text-accent sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-text/60">
                        {project.category}
                      </p>
                      {project.description && (
                        <p className="mt-3 text-sm leading-relaxed text-text/80">{project.description}</p>
                      )}
                    </div>
                    {project.year && (
                      <span className="shrink-0 rounded-full border border-text/[0.1] bg-text/[0.04] px-3 py-1 font-heading text-xs font-semibold text-text/70">
                        {project.year}
                      </span>
                    )}
                  </div>
                </a>
              </LiquidCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
