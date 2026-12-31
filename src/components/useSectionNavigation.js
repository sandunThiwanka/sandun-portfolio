import { useLayoutEffect, useState } from "react";
import { previewMotion } from "../usePortfolioReducedMotion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const easeOut = progress => 1 - (1 - progress) ** 4;

export default function useSectionNavigation(links) {
  const [active, setActive] = useState("#home");

  useLayoutEffect(() => {
    const sections = links
      .filter(link => link.href.startsWith("#"))
      .map(link => document.getElementById(link.href.slice(1)))
      .filter(Boolean);
    const scroll = new Lenis({
      autoRaf: true,
      respectReducedMotion: !previewMotion,
      lerp: 0.16,
      prevent: element => element.tagName === "TEXTAREA",
    });
    let positions = [];
    let highlighted;
    let destination;

    function highlight(hash) {
      if (highlighted === hash) return;
      highlighted = hash;
      setActive(hash);
    }

    function sync() {
      if (destination) return;
      const marker = window.scrollY + window.innerHeight * 0.35;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? positions.at(-1) : positions.findLast(item => item.top <= marker);
      highlight(current?.hash || "#home");
    }

    function measure() {
      positions = sections.map(section => ({
        hash: "#" + section.id,
        top: section.getBoundingClientRect().top + window.scrollY,
      })).sort((a, b) => a.top - b.top);
      sync();
    }

    function interrupt() {
      if (!destination) return;
      destination = null;
      scroll.stop();
      scroll.start();
      sync();
    }

    function navigate(event) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.altKey || event.shiftKey) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link || link.target || link.hasAttribute("download")) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target || !target.matches("main section")) return;

      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      destination = link.hash;
      highlight(destination);
      const distance = Math.abs(target.getBoundingClientRect().top);
      scroll.scrollTo(target, {
        duration: Math.min(1.05, 0.48 + distance / 7000),
        easing: easeOut,
        onComplete() {
          destination = null;
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
          sync();
        },
      });
    }

    function handleKey(event) {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        interrupt();
      }
    }

    measure();
    // React mounts the sections after the browser's initial fragment lookup.
    const initialTarget = document.getElementById(location.hash.slice(1));
    if (initialTarget?.matches("main section") && window.scrollY === 0) {
      scroll.scrollTo(initialTarget, { immediate: true });
      sync();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    sections.forEach(section => observer.observe(section));
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("popstate", interrupt);
    window.addEventListener("keydown", handleKey);
    window.addEventListener("wheel", interrupt, { capture: true, passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    document.addEventListener("click", navigate);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", measure);
      window.removeEventListener("popstate", interrupt);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("wheel", interrupt, true);
      window.removeEventListener("touchstart", interrupt);
      document.removeEventListener("click", navigate);
      scroll.destroy();
    };
  }, [links]);

  return active;
}
