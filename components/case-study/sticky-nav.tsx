"use client";

import { useEffect, useState } from "react";

import { useActiveSection } from "@/components/use-active-section";

export type NavLink = { label: string; href: string };

/** How far down the page, in px, the menu fades in. The site header is gone by then. */
const SHOW_AFTER = 100;

function useScrolledPast(distance: number) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const update = () => setPast(window.scrollY > distance);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [distance]);

  return past;
}

/**
 * The side menu. It stays in the empty space right of the case study's column,
 * so the column keeps its width and stays centered on the page.
 */
export function StickyNav({
  items,
  label = "Case study sections",
}: {
  items: NavLink[];
  label?: string;
}) {
  const active = useActiveSection(items);
  const shown = useScrolledPast(SHOW_AFTER);

  return (
    <nav
      aria-label={label}
      className={`fixed left-[calc(50%+min(var(--container-study)/2,50%-var(--spacing-rail)))] top-24 z-10 hidden flex-col items-start gap-2 pl-[clamp(36px,var(--spacing-rail)-144px,120px)] transition-[opacity,visibility] duration-300 desktop:flex ${
        shown ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          aria-current={active === item.href.slice(1) ? "location" : undefined}
          className={`relative font-mono text-caption transition-colors ${
            active === item.href.slice(1)
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {/* The black terminal block, in the gap beside the label. It blinks as it lands. */}
          {active === item.href.slice(1) ? (
            <span
              aria-hidden
              className="absolute right-full top-1/2 mr-2 h-3.5 w-[7px] -translate-y-1/2 rounded-xs bg-black motion-safe:animate-[cursor-blink_360ms_step-end_2]"
            />
          ) : null}
          {item.label}
        </a>
      ))}
    </nav>
  );
}
