import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [data-liquid="true"]';

/**
 * Smooth liquid-blob cursor follower for fine-pointer devices.
 * Uses only --color-accent and --color-text opacities and respects reduced motion.
 */
export default function LiquidCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Lagging outer liquid blob + snappy inner droplet
  const blobX = useSpring(mouseX, { stiffness: 170, damping: 22, mass: 0.7 });
  const blobY = useSpring(mouseY, { stiffness: 170, damping: 22, mass: 0.7 });
  const dotX = useSpring(mouseX, { stiffness: 520, damping: 32, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 520, damping: 32, mass: 0.25 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    updateAvailability();

    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);
    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      setHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
      aria-hidden="true"
    >
      {/* Morphing liquid electric-blue aura */}
      <motion.div
        style={{
          x: blobX,
          y: blobY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.82 : hovering ? 1.55 : 1,
        }}
        transition={{
          opacity: { duration: 0.2 },
          scale: { type: "spring", stiffness: 260, damping: 20 },
        }}
        className={`animate-liquid-morph h-12 w-12 border transition-colors duration-300 ${
          hovering
            ? "border-text/30 bg-accent/25 shadow-[0_0_32px_rgba(9,108,237,0.45)] backdrop-blur-[2px]"
            : "border-accent/35 bg-accent/10 shadow-[0_0_24px_rgba(9,108,237,0.22)]"
        }`}
      />

      {/* Crisp inner liquid core */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 1.6 : hovering ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="h-2.5 w-2.5 rounded-full bg-text shadow-[0_0_12px_rgba(9,108,237,0.85)]"
      />
    </div>
  );
}
