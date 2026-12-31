import { motion } from "framer-motion";
import { usePortfolioReducedMotion } from "../usePortfolioReducedMotion";

export function Reveal({ children, delay = 0, y = 20, className = "", immediate = false }) {
  const reduced = usePortfolioReducedMotion();
  const visible = { opacity: 1, y: 0, scale: 1 };
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y, scale: 0.985 }}
      animate={immediate ? visible : undefined}
      whileInView={immediate ? undefined : visible}
      viewport={{ once: true, amount: 0.05, margin: "0px 0px 80px 0px" }}
      transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : Math.min(delay, 0.1), ease: [0.2, 0.75, 0.22, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LiquidCard({ children, className = "" }) {
  return (
    <div className={"glass-card group relative overflow-hidden " + className}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Shared section header with eyebrow, bold title, and optional right-side content.
 */
export function SectionHeader({ eyebrow, title, children, className = "" }) {
  return (
    <div
      className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end ${className}`}
    >
      <Reveal className="lg:col-span-7">
        {eyebrow && (
          <p className="mb-3 font-heading text-base font-semibold tracking-tight text-accent sm:text-lg">
            {eyebrow}
          </p>
        )}
        <h2 className="font-heading text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-text">
          {title}
        </h2>
      </Reveal>
      {children && (
        <Reveal delay={0.1} className="lg:col-span-5">
          {children}
        </Reveal>
      )}
    </div>
  );
}
