import { useEffect, useState } from "react";
import useSectionNavigation from "./useSectionNavigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useContent } from "../context/ContentContext";

export default function Navbar() {
  const { content } = useContent();
  const [mobileOpen, setMobileOpen] = useState(false);

  const active = useSectionNavigation(content.nav.links);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  return (
    <header className="portfolio-nav sticky top-0 z-50 bg-[#050911]">
      <div className="portfolio-nav__frame relative flex min-h-[4.25rem] items-center justify-between gap-4 px-[3.7%]">
        <a onClick={() => setMobileOpen(false)} href="#home" className="font-heading text-xl font-extrabold tracking-tight text-white">
          {content.site.logoText}
        </a>
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="primary-nav"
          aria-label={mobileOpen ? content.nav.mobileMenuCloseLabel : content.nav.mobileMenuOpenLabel}
          className="grid size-11 place-items-center border border-white/20 text-white md:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          id="primary-nav"
          aria-label="Primary navigation"
          className={`${mobileOpen ? "block" : "hidden"} absolute inset-x-0 top-full border border-white/15 bg-[#08172b] md:static md:block md:border-0 md:bg-transparent`}
        >
          <ul className="flex flex-col gap-1 p-3 md:flex-row md:gap-1 md:p-0">
            {content.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active === link.href ? "location" : undefined}
                  className="nav-link"
                >
                  {active === link.href && (
                    <motion.span layoutId="current-link" className="nav-highlight" transition={{ type: "spring", stiffness: 340, damping: 34 }} />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
