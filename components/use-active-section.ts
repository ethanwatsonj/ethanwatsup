"use client";

import { useEffect, useState } from "react";

/**
 * Distance from the top of the screen, in px, where a section becomes current.
 * Just below where menu links land (scroll-mt-24, 96px), so a clicked section
 * always wins over a short one that follows it.
 */
const READING_LINE = 160;

/**
 * Returns the id of the section being read: the last one whose top has passed
 * the reading line, or null above the first. Near the end of the page the line
 * slides to the bottom of the screen, so a short last section still gets its turn.
 */
export function useActiveSection(items: readonly { href: string }[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const nodes = items
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));

    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const remaining =
        document.documentElement.scrollHeight - viewport - window.scrollY;
      const line = Math.max(READING_LINE, viewport - remaining);
      const current = nodes.findLast(
        (node) => node.getBoundingClientRect().top <= line,
      );
      setActive(current?.id ?? null);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return active;
}
