import { useReducedMotion } from "framer-motion";

// Designers can preview full motion locally even when the OS requests reduced motion.
export const previewMotion = import.meta.env.DEV &&
  ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) &&
  new URLSearchParams(location.search).get("motion") !== "off";

export function usePortfolioReducedMotion() {
  const reduced = useReducedMotion();
  return !previewMotion && reduced;
}
