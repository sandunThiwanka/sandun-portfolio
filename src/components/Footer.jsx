import { ArrowUp, SlidersHorizontal } from "lucide-react";
import { useContent } from "../context/ContentContext";

/**
 * Minimal footer with copyright notice, Admin Dashboard link, and smooth "Back to top" link.
 */
export default function Footer({ onOpenAdmin }) {
  const { content } = useContent();
  const { copyright, note, adminLabel, backToTopLabel } = content.footer;

  return (
    <footer className="border-t border-text/[0.08] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-text/60 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span className="font-medium text-text/80">{copyright}</span>
          <span aria-hidden="true" className="text-text/25">
            ·
          </span>
          <span>{note}</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#admin"
            onClick={(e) => {
              if (onOpenAdmin) {
                e.preventDefault();
                onOpenAdmin();
              }
            }}
            className="inline-flex items-center gap-2 rounded-full border border-text/[0.1] bg-text/[0.04] px-4 py-2 font-heading text-xs font-semibold text-text/75 transition-colors hover:border-accent/50 hover:text-text"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{adminLabel || "Admin"}</span>
          </a>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-full border border-text/[0.1] bg-text/[0.04] px-4 py-2 font-heading text-xs font-semibold text-text/80 transition-colors hover:border-accent/50 hover:text-text"
          >
            <span>{backToTopLabel}</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
