import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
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
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const touch = window.matchMedia("(hover: none), (pointer: coarse)");
    let observer;
    const observe = () => {
      observer?.disconnect();
      setInView(false);
      if (!touch.matches || !("IntersectionObserver" in window) || !cardRef.current) return;
      // Activate cards around the middle of the screen as the user scrolls.
      const inset = Math.round(window.innerHeight * 0.25);
      observer = new IntersectionObserver(([entry]) => {
        setInView(entry.isIntersecting);
      }, { rootMargin: `-${inset}px 0px -${inset}px 0px`, threshold: 0 });
      observer.observe(cardRef.current);
    };
    observe();
    touch.addEventListener("change", observe);
    window.addEventListener("resize", observe);
    return () => {
      observer?.disconnect();
      touch.removeEventListener("change", observe);
      window.removeEventListener("resize", observe);
    };
  }, []);

  return (
    <div ref={cardRef} className={"glass-card group relative overflow-hidden " + (inView ? "is-in-view " : "") + className}>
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
