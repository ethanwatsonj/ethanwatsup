"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

import { headerLinks } from "@/lib/site-data";

export type Trail = { title: string; href: string };

const navClass =
  "px-1 py-0.5 font-mono text-nav text-ink-soft transition-colors hover:text-ink active:text-ink";

/*
  A small version of the home headline flicker. A black box runs left to right
  over the old text. Each new letter shows inside the box first, and a few
  a/o/e letters rest as an asterisk before they settle.
*/
const SWEEP_MS = 450;
const MIN_STEP_MS = 14;
const MAX_STEP_MS = 40;
/** How many letters the box covers at once. */
const BOX_STEPS = 2;
const ASTERISK_MS = 240;
const MAX_ASTERISKS = 3;
const ASTERISK_LETTERS = new Set(["a", "o", "e"]);

/**
 * The trail last shown by any header. The main site and the Lab each mount
 * their own, so this lets a new header animate from what the old one showed.
 */
let lastTrail: Trail | null | undefined;

type Cell = { span: HTMLElement; char: string; at: number; asterisk: boolean };

function pickAsterisks(spans: HTMLElement[]) {
  const picked = new Set<HTMLElement>();
  const letters = spans.filter((span) =>
    ASTERISK_LETTERS.has(span.dataset.cell ?? ""),
  );
  while (letters.length && picked.size < MAX_ASTERISKS) {
    const index = Math.floor(Math.random() * letters.length);
    picked.add(letters.splice(index, 1)[0]!);
  }
  return picked;
}

function paintCell(cell: Cell, elapsed: number, boxMs: number) {
  const { span, char } = cell;
  const age = elapsed - cell.at;
  const boxed = age >= 0 && age < boxMs;
  const asterisk =
    cell.asterisk && age >= boxMs && age < boxMs + ASTERISK_MS;
  const text = asterisk ? "*" : char;

  span.style.visibility = age < 0 ? "hidden" : "";
  span.style.backgroundColor = boxed ? "var(--color-black)" : "";
  span.style.color = boxed ? "var(--color-white)" : "";
  if (span.textContent !== text) span.textContent = text;
}

function playSweep(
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
  // Position in letters from the start, so both texts share one moving edge.
  const column = (span: HTMLElement) =>
    (span.getBoundingClientRect().left - origin) / charWidth;
  // On narrow screens a long title is cut short, so skip its hidden letters.
  const visibleCells = (layer: HTMLElement) => {
    const right = layer.getBoundingClientRect().right;
    return [...layer.querySelectorAll<HTMLElement>("[data-cell]")].filter(
      (span) => span.getBoundingClientRect().left < right,
    );
  };

  const newSpans = visibleCells(incoming);
  const oldSpans = visibleCells(outgoing);
  const newColumns = newSpans.map(column);
  const lastColumn = Math.max(1, ...newColumns, ...oldSpans.map(column));
  const step = Math.min(
    MAX_STEP_MS,
    Math.max(MIN_STEP_MS, SWEEP_MS / lastColumn),
  );
  const boxMs = step * BOX_STEPS;
  const asterisks = pickAsterisks(newSpans);
  const cells: Cell[] = newSpans.map((span, index) => ({
    span,
    char: span.dataset.cell ?? "",
    at: newColumns[index]! * step,
    asterisk: asterisks.has(span),
  }));
  // The texts are not on the same grid, so old letters go one letter early
  // instead of showing through the box.
  const oldCells = oldSpans.map((span) => ({
    span,
    until: (column(span) - 1) * step,
  }));
  const sweepEnd = lastColumn * step;
  const end = Math.max(
    sweepEnd,
    ...cells.map((cell) => cell.at + boxMs + (cell.asterisk ? ASTERISK_MS : 0)),
  );
  const title = incoming.querySelector<HTMLElement>("[data-trail-title]");

  const paint = (elapsed: number) => {
    for (const cell of cells) paintCell(cell, elapsed, boxMs);
    for (const { span, until } of oldCells) {
      span.style.visibility = elapsed >= until ? "hidden" : "";
    }
    // The ellipsis of a cut title belongs to no letter: hold it to the end of
    // the sweep, and drop the old one with the last of the old text.
    if (title) title.style.textOverflow = elapsed < sweepEnd ? "clip" : "";
    if (elapsed >= sweepEnd) outgoing.style.visibility = "hidden";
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

/** Plain text at rest, one span per letter while the sweep runs. */
function Cells({ text, split }: { text: string; split: boolean }) {
  if (!split) return text;
  return [...text].map((char, index) => (
    <span key={index} data-cell={char} className="rounded-xs">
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
    return playSweep(incoming.current, outgoing.current, () =>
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
