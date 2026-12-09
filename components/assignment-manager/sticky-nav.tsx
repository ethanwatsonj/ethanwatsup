"use client";

import { useEffect, useState } from "react";

import { stickyNav } from "@/lib/assignment-manager-data";

const sectionIds = ["overview", "define", "design", "impact", "reflection"] as const;

export function StickyNav() {
  const [active, setActive] = useState<string>("define");

  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-20 hidden w-[140px] shrink-0 flex-col items-start gap-2 desktop:flex"
    >
      {stickyNav.map((item) => {
        const id = item.href.slice(1);
        const isActive =
          id === "top" ? active === "overview" : active === id;

        return (
          <a
            key={item.label}
            href={item.href}
            className={`font-mono text-sm leading-[1.4] tracking-[0.02em] transition-colors ${
              isActive ? "text-ink" : "text-ink-soft hover:text-ink"
            }`}
            style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on' }}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
