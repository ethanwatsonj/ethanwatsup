"use client";

import { useActiveSection } from "@/components/use-active-section";

export type NavLink = { label: string; href: string };

export function StickyNav({
  items,
  label = "Case study sections",
}: {
  items: NavLink[];
  label?: string;
}) {
  const active = useActiveSection(items);

  return (
    <nav
      aria-label={label}
      className="sticky top-20 hidden w-[140px] shrink-0 flex-col items-start gap-2 desktop:flex"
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
