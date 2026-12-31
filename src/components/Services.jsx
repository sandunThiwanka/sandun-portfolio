import {
  Box,
  Code,
  Globe,
  Layers,
  Layout,
  Megaphone,
  Palette,
  PenTool,
  Sparkles,
  Video,
} from "lucide-react";
import { useContent } from "../context/ContentContext";
import Button from "./Button";
import ToolsMarquee from "./ToolsMarquee";
import { LiquidCard, Reveal, SectionHeader } from "./Reveal";

const ICON_MAP = {
  Layers,
  Layout,
  Sparkles,
  Box,
  Palette,
  Video,
  Code,
  PenTool,
  Globe,
  Megaphone,
};

export const SERVICE_ICON_NAMES = Object.keys(ICON_MAP);

/**
 * Skills cards and a horizontal strip of software logos.
 */
export default function Services() {
  const { content } = useContent();
  const { title, description, ctaHref, ctaLabel, items, featureCard } = content.services;
  const motion = { ...featureCard, id: "motion", icon: "Video", caption: featureCard.eyebrow };
  const skills = [...items.slice(0, 1), motion, ...items.slice(1)];

  return (
    <section id="services" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title={title}>
          {description && <p>{description}</p>}
          {ctaLabel && <Button href={ctaHref}>{ctaLabel}</Button>}
        </SectionHeader>
        <div className="skills-grid mt-12 grid gap-5 md:grid-cols-3">
          {skills.map((skill, index) => {
            const Icon = ICON_MAP[skill.icon] || Layers;
            return (
              <Reveal key={skill.id} delay={index * 0.06}>
                <LiquidCard className="skill-panel">
                  <Icon aria-hidden="true" size={32} strokeWidth={1.65} />
                  {skill.caption && <p>{skill.caption}</p>}
                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>
                  {skill.ctaLabel && <Button href={skill.ctaHref}>{skill.ctaLabel}</Button>}
                </LiquidCard>
              </Reveal>
            );
          })}
        </div>
        <ToolsMarquee {...content.toolsSection} />
      </div>
    </section>
  );
}
