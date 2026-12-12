"use client";

import { useEffect, useRef, useState } from "react";
import { Anton } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import type { Idea } from "@/data/portfolio";

const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap" });

/** Each idea's own look, taken from its site. */
const themes: Record<
  Idea["slug"],
  { bg: string; fg: string; accent: string; accentSuffix?: string; belt: string; Mark: typeof OrderAiMark }
> = {
  orderai: { bg: "#f7f5ed", fg: "#191815", accent: "#ef361b", accentSuffix: ".ai", belt: "Order up!", Mark: OrderAiMark },
};

/**
 * An idea, as a full-width bar: logo, name and description until hovered,
 * then it takes on the idea's own look — its colors, its logo spinning and
 * its ticker belt (styles under .idea in
 * globals.css). Phones have no hover, so there the card lights up while it
 * sits in the middle of the screen.
 */
export default function IdeaCard({ idea }: { idea: Idea }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [inView, setInView] = useState(false);
  const { bg, fg, accent, accentSuffix, belt, Mark } = themes[idea.slug];
  const split = accentSuffix && idea.name.endsWith(accentSuffix);
  const base = split ? idea.name.slice(0, -accentSuffix.length) : idea.name;

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: none)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "-35% 0px -35% 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      ref={ref}
      href={idea.href}
      target="_blank"
      rel="noopener noreferrer"
      data-active={inView || undefined}
      className="idea group relative flex items-start gap-4 overflow-hidden rounded-md border border-line bg-surface p-5 pb-14 sm:gap-5"
      style={{ "--idea-bg": bg, "--idea-fg": fg, "--idea-accent": accent } as React.CSSProperties}
    >
      <Mark className="idea-logo mt-0.5 h-10 w-10 shrink-0" />
      <div className="min-w-0 flex-1">
        <h3 className="idea-name text-[18px] font-medium">
          {base}
          {split && <span className="idea-accent">{accentSuffix}</span>}
        </h3>
        <p className="idea-muted mt-1.5 text-[14px] leading-relaxed text-muted">{idea.description}</p>
        <p className="idea-muted mt-3 flex items-center gap-1 text-[13px] text-faint">
          {idea.meta} <ArrowUpRight size={13} />
        </p>
      </div>
      <div aria-hidden="true" className={`idea-belt ${anton.className}`}>
        <div className="idea-belt-track">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className="flex items-center whitespace-nowrap">
              <Mark className="mx-3 h-3.5 w-3.5" />
              {belt}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

/** Order.ai's asterisk, as drawn in its own assets/mark.svg. */
function OrderAiMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <g className="idea-spin">
        <path d="M20 0V40M0 20H40M6 6L34 34M6 34L34 6" stroke="#ef361b" strokeWidth="8" />
      </g>
    </svg>
  );
}
