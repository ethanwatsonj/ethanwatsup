"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

import { headerLinks } from "@/lib/site-data";

export type Trail = { title: string; href: string };

const navClass =
  "px-1 py-0.5 font-mono text-caption text-muted-foreground transition-colors hover:text-foreground active:text-foreground";

/*
  A small version of the home headline flicker. Opening a page, a black block
  types its title over the header links, with the uneven rhythm of a person
  typing. Going back out, the block deletes the title from the end, then types
  the links back in.
*/
type Pace = { totalMs: number; minKeyMs: number; maxKeyMs: number };
/** Aim for the total. Long titles go faster per letter, short ones slower. */
const TITLE_PACE: Pace = { totalMs: 1150, minKeyMs: 38, maxKeyMs: 85 };
const DELETE_PACE: Pace = { totalMs: 550, minKeyMs: 20, maxKeyMs: 45 };
const LINKS_PACE: Pace = { totalMs: 600, minKeyMs: 38, maxKeyMs: 85 };
/** How long the block rests on the last letter. */
const REST_MS = 240;
/** Beat before the first letter, so the eye gets there first. */
const LEAD_MS = 120;
/**
 * Opening a page causes a few slow frames, which would swallow several letters
 * at once. The typing waits for them instead, up to a limit, so that it still
 * finishes on time on a device where every frame is slow.
 */
const SLOW_FRAME_MS = 32;
const MAX_HELD_MS = 300;

/**
 * The trail last shown by any header. The main site and the Lab each mount
 * their own, so this lets a new header animate from what the old one showed.
 */
let lastTrail: Trail | null | undefined;

/** When a letter shows, and when the block sits on it. */
type Cell = {
  span: HTMLElement;
  showAt: number;
  hideAt: number;
  blockAt: number;
  blockUntil: number;
};

const between = (min: number, max: number) =>
  min + Math.random() * (max - min);

/** Turn relative waits into moments, paced to suit how many there are. */
function toTimes(waits: number[], start: number, pace: Pace) {
  const count = Math.max(1, waits.length);
  const keyMs = Math.min(
    pace.maxKeyMs,
    Math.max(pace.minKeyMs, pace.totalMs / count),
  );
  const total = waits.reduce((sum, wait) => sum + wait, 0) || 1;
  const scale = (keyMs * count) / total;
  const times = [start];
  for (const wait of waits) times.push(times[times.length - 1]! + wait * scale);
  return times;
}

/**
 * Waits between letter positions. `typed` holds the new text by position, with
 * gaps where there is nothing to type.
 */
function typingWaits(typed: Map<number, string>, first: number, last: number) {
  let run = Math.round(between(2, 5));
  const waits: number[] = [];
  for (let column = first + 1; column <= last; column++) {
    if (!typed.has(column)) {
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
  return waits;
}

/** Delete from the end: one press, a beat, then a held key. */
function planDeleting(spans: HTMLElement[]) {
  const reversed = [...spans].reverse();
  const waits = reversed.map((_, i) => (i === 0 ? 3 : between(0.6, 1.4)));
  const times = toTimes(waits, LEAD_MS, DELETE_PACE);
  const cells: Cell[] = reversed.map((span, i) => ({
    span,
    showAt: 0,
    hideAt: times[i + 1]!,
    blockAt: times[i]!,
    blockUntil: times[i + 1]!,
  }));
  return { cells, end: times[times.length - 1]! };
}

function paintCell(cell: Cell, elapsed: number) {
  const { style } = cell.span;
  const shown = elapsed >= cell.showAt && elapsed < cell.hideAt;
  const blocked = elapsed >= cell.blockAt && elapsed < cell.blockUntil;

  style.visibility = shown ? "" : "hidden";
  style.backgroundColor = blocked ? "var(--color-black)" : "";
  // The block is solid: a letter only appears once the block has moved on.
  style.color = blocked ? "transparent" : "";
}

function playTyping(
  incoming: HTMLElement,
  outgoing: HTMLElement,
  goingBack: boolean,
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

  const deleting = goingBack ? planDeleting(oldSpans) : null;
  const first = deleting ? (newColumns[0] ?? 0) : 0;
  const last = Math.max(first, ...newColumns, ...(deleting ? [] : oldColumns));
  const times = toTimes(
    typingWaits(
      new Map(
        newSpans.map((span, i) => [newColumns[i]!, span.textContent ?? ""]),
      ),
      first,
      last,
    ),
    deleting?.end ?? LEAD_MS,
    deleting ? LINKS_PACE : TITLE_PACE,
  );
  const timeAt = (position: number) => times[position - first]!;
  const typedEnd = timeAt(last);
  const end = typedEnd + REST_MS;

  const cells: Cell[] = [
    ...newSpans.map((span, i) => ({
      span,
      showAt: timeAt(newColumns[i]!),
      hideAt: Infinity,
      blockAt: timeAt(newColumns[i]!),
      // The block waits on each letter until the next one is typed.
      blockUntil: i + 1 < newSpans.length ? timeAt(newColumns[i + 1]!) : end,
    })),
    ...(deleting?.cells ??
      oldSpans.map((span, i) => ({
        span,
        showAt: 0,
        hideAt: timeAt(oldColumns[i]!),
        blockAt: Infinity,
        blockUntil: Infinity,
      }))),
  ];
  // The ellipsis of a cut title belongs to no letter, so it needs its own
  // timing: last to arrive when typing, first to go when deleting.
  const newTitle = incoming.querySelector<HTMLElement>("[data-trail-title]");
  const oldTitle = outgoing.querySelector<HTMLElement>("[data-trail-title]");
  const oldEnd = deleting?.end ?? typedEnd;

  const paint = (elapsed: number) => {
    for (const cell of cells) paintCell(cell, elapsed);
    if (newTitle) {
      newTitle.style.textOverflow = elapsed < typedEnd ? "clip" : "";
    }
    if (oldTitle && deleting) {
      oldTitle.style.textOverflow = elapsed >= LEAD_MS ? "clip" : "";
    }
    if (elapsed >= oldEnd) outgoing.style.visibility = "hidden";
  };

  let elapsed = 0;
  let holdLeft = MAX_HELD_MS;
  let previous: number | undefined;
  const tick = (now: number) => {
    const passed = now - (previous ?? now);
    const held = Math.min(Math.max(0, passed - SLOW_FRAME_MS), holdLeft);
    holdLeft -= held;
    elapsed += passed - held;
    previous = now;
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
        <span aria-hidden className="font-mono text-caption text-neutral-400">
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
    return playTyping(incoming.current, outgoing.current, !href, () =>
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
