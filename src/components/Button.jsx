import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

/**
 * Pill-shaped CTA button with circular arrow badge, spring hover lift,
 * and subtle liquid sheen sweep.
 */
export default function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  ariaLabel,
}) {
  const isPrimary = variant === "primary";

  const containerClasses = [
    "group relative inline-flex items-center gap-3.5 overflow-hidden rounded-full pl-6 pr-2 py-2",
    "font-heading text-sm sm:text-[15px] font-semibold tracking-tight",
    "transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    isPrimary
      ? "bg-accent text-text hover:shadow-accent-glow-strong"
      : "bg-text text-bg hover:bg-text/95 hover:shadow-accent-glow",
    className,
  ].join(" ");

  const circleClasses = [
    "relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300",
    "group-hover:scale-105",
    isPrimary ? "bg-text text-bg" : "bg-accent text-text",
  ].join(" ");

  const inner = (
    <>
      {/* Subtle liquid highlight sweep on hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] transition-transform duration-700 ease-out group-hover:translate-x-[140%] ${
          isPrimary
            ? "bg-gradient-to-r from-transparent via-text/25 to-transparent"
            : "bg-gradient-to-r from-transparent via-accent/20 to-transparent"
        }`}
      />
      <span className="relative z-10">{children}</span>
      <span className={circleClasses} aria-hidden="true">
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </>
  );

  const springProps = {
    whileHover: { scale: 1.03, y: -2 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring", stiffness: 360, damping: 22 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        className={containerClasses}
        aria-label={ariaLabel}
        {...springProps}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={containerClasses}
      aria-label={ariaLabel}
      {...springProps}
    >
      {inner}
    </motion.button>
  );
}
