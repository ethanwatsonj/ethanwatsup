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
          className={`font-mono text-caption transition-colors ${
            active === item.href.slice(1)
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
