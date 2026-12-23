"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

import { headerLinks } from "@/lib/site-data";

export type Trail = { title: string; href: string };

const navClass =
  "px-1 py-0.5 font-mono text-nav text-ink-soft transition-colors hover:text-ink active:text-ink";

/*
  A small version of the home headline flicker. A black block types the new
  text over the old text, one letter at a time, with the uneven rhythm of a
  person typing: quick runs of letters, then a short pause.
*/
/** Aim for this in total. Long titles are typed faster per letter. */
const TYPING_MS = 750;
const MIN_KEY_MS = 24;
const MAX_KEY_MS = 60;
/** How long the block rests on the last letter. */
const REST_MS = 180;

/**
 * The trail last shown by any header. The main site and the Lab each mount
 * their own, so this lets a new header animate from what the old one showed.
 */
let lastTrail: Trail | null | undefined;

type Cell = { span: HTMLElement; at: number; until: number };

const between = (min: number, max: number) =>
  min + Math.random() * (max - min);

/**
 * When the block reaches each letter position. `typed` holds the new text by
 * position, with gaps where there is nothing to type and old text is cleared.
 */
function typingTimes(typed: Map<number, string>, lastColumn: number) {
  let run = Math.round(between(2, 5));
  const waits: number[] = [];
  for (let column = 1; column <= lastColumn; column++) {
    const char = typed.get(column);
    if (char === undefined) {
      waits.push(0.4);
    } else if (typed.get(column - 1) === " ") {
      // Think for a moment before the next word.
      waits.push(between(2.5, 4));
    } else if (--run <= 0) {
      run = Math.round(between(2, 5));
      waits.push(between(1.8, 3));
    } else {
      waits.push(between(0.3, 0.9));
    }
  }

  const keyMs = Math.min(
    MAX_KEY_MS,
    Math.max(MIN_KEY_MS, TYPING_MS / Math.max(1, lastColumn)),
  );
  const total = waits.reduce((sum, wait) => sum + wait, 0) || 1;
  const scale = (keyMs * waits.length) / total;
  const times = [0];
  for (const wait of waits) times.push(times[times.length - 1]! + wait * scale);
  return times;
}

function paintCell({ span, at, until }: Cell, elapsed: number) {
  const boxed = elapsed >= at && elapsed < until;

  span.style.visibility = elapsed < at ? "hidden" : "";
  span.style.backgroundColor = boxed ? "var(--color-black)" : "";
  span.style.color = boxed ? "var(--color-white)" : "";
}

function playTyping(
  incoming: HTMLElement,
  outgoing: HTMLElement,
  onDone: () => void,
) {
  let frame = 0;
  const stop = () => cancelAnimationFrame(frame);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    outgoing.style.visibility = "hidden";
    frame = requestAnimationFrame(onDone);
    return stop;
  }

  const origin = incoming.getBoundingClientRect().left;
  const charWidth =
    incoming.querySelector("[data-cell]")?.getBoundingClientRect().width || 1;
  // Position in letters from the start, so both texts share one block.
  const column = (span: HTMLElement) =>
    Math.max(0, (span.getBoundingClientRect().left - origin) / charWidth);
  // On narrow screens a long title is cut short, so skip its hidden letters.
  const visibleCells = (layer: HTMLElement) => {
    const right = layer.getBoundingClientRect().right;
    return [...layer.querySelectorAll<HTMLElement>("[data-cell]")].filter(
      (span) => span.getBoundingClientRect().left < right,
    );
  };

  const newSpans = visibleCells(incoming);
  const oldSpans = visibleCells(outgoing);
  const newColumns = newSpans.map((span) => Math.floor(column(span)));
  // The texts are not on the same grid, so old letters go one letter early
  // instead of showing through the block.
  const oldColumns = oldSpans.map((span) =>
    Math.max(0, Math.floor(column(span) - 1)),
  );
  const times = typingTimes(
    new Map(newSpans.map((span, i) => [newColumns[i]!, span.textContent ?? ""])),
    Math.max(0, ...newColumns, ...oldColumns),
  );
  const typedEnd = times[times.length - 1]!;
  const end = typedEnd + REST_MS;
  // The block waits on each letter until the next one is typed.
  const cells: Cell[] = newSpans.map((span, i) => ({
    span,
    at: times[newColumns[i]!]!,
    until: i + 1 < newSpans.length ? times[newColumns[i + 1]!]! : end,
  }));
  const oldCells = oldSpans.map((span, i) => ({
    span,
    until: times[oldColumns[i]!]!,
  }));
  const title = incoming.querySelector<HTMLElement>("[data-trail-title]");

  const paint = (elapsed: number) => {
    for (const cell of cells) paintCell(cell, elapsed);
    for (const { span, until } of oldCells) {
      span.style.visibility = elapsed >= until ? "hidden" : "";
    }
    // The ellipsis of a cut title belongs to no letter: hold it to the end of
    // the typing, and drop the old one with the last of the old text.
    if (title) title.style.textOverflow = elapsed < typedEnd ? "clip" : "";
    if (elapsed >= typedEnd) outgoing.style.visibility = "hidden";
  };

  let start: number | undefined;
  const tick = (now: number) => {
    start ??= now;
    const elapsed = now - start;
    paint(elapsed);
    if (elapsed >= end) onDone();
    else frame = requestAnimationFrame(tick);
  };

  paint(0);
  frame = requestAnimationFrame(tick);
  return stop;
}

/** Plain text at rest, one span per letter while the typing runs. */
function Cells({ text, split }: { text: string; split: boolean }) {
  if (!split) return text;
  return [...text].map((char, index) => (
    <span key={index} data-cell className="rounded-xs">
      {char}
    </span>
  ));
}

function TrailItems({ trail, split }: { trail: Trail | null; split: boolean }) {
  if (trail) {
    return (
      <span className="flex min-w-0 items-center gap-breadcrumb pl-breadcrumb">
        <span aria-hidden className="font-mono text-nav text-neutral-400">
          <Cells text="/" split={split} />
        </span>
        <Link
          href={trail.href}
          data-trail-title
          aria-label={split ? trail.title : undefined}
          className={`${navClass} max-w-[min(52vw,28rem)] truncate`}
        >
          <Cells text={trail.title} split={split} />
        </Link>
      </span>
    );
  }

  return (
    <span className="flex items-center gap-nav pl-nav">
      {headerLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noreferrer" : undefined}
          aria-label={split ? link.label : undefined}
          className={navClass}
        >
          <Cells text={link.label} split={split} />
        </Link>
      ))}
    </span>
  );
}

/** The name, followed by the header links or by the page you are on. */
export function HeaderTrail({ trail }: { trail: Trail | null }) {
  const [from, setFrom] = useState<Trail | null>();
  const incoming = useRef<HTMLDivElement>(null);
  const outgoing = useRef<HTMLDivElement>(null);
  const changing = from !== undefined;
  const title = trail?.title;
  const href = trail?.href;

  // Next keeps the hidden layout mounted, so this also runs when a header is
  // shown again. A layout effect starts the change before the new text paints.
  useLayoutEffect(() => {
    const previous = lastTrail;
    lastTrail = title && href ? { title, href } : null;
    if (previous === undefined || previous?.href === href) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFrom(previous);
  }, [title, href]);

  useLayoutEffect(() => {
    if (from === undefined || !incoming.current || !outgoing.current) return;
    return playTyping(incoming.current, outgoing.current, () =>
      setFrom(undefined),
    );
  }, [from, href]);

  return (
    <div className="flex min-w-0 items-center justify-start">
      <Link href="/" className={`shrink-0 ${navClass}`}>
        Ethan Watson
      </Link>
      <nav className="relative min-w-0">
        <div key={href ?? "links"} ref={incoming}>
          <TrailItems trail={trail} split={changing} />
        </div>
        {changing ? (
          <div
            key={`from-${from?.href ?? "links"}`}
            ref={outgoing}
            aria-hidden
            inert
            className="pointer-events-none absolute left-0 top-0 w-max"
          >
            <TrailItems trail={from} split />
          </div>
        ) : null}
      </nav>
    </div>
  );
}
