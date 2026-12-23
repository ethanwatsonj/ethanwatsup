"use client";

import { useActiveSection } from "@/components/use-active-section";
import { stickyNav } from "@/lib/assignment-manager-data";

export function StickyNav() {
  const active = useActiveSection(stickyNav);

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-20 hidden w-[140px] shrink-0 flex-col items-start gap-2 desktop:flex"
    >
      {stickyNav.map((item) => {
        const id = item.href.slice(1);
        const isActive = active === id;

        return (
          <a
            key={item.label}
            href={item.href}
            className={`font-mono text-caption transition-colors ${
              isActive ? "text-ink" : "text-ink-soft hover:text-ink"
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
