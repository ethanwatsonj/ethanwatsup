"use client";

import { useEffect, useRef } from "react";

/**
 * Exact port of Framer home flicker (module -Id8rlK1…):
 * vowels a/o/e → Onest asterisk SVG, 510ms inverted flash, max 3 glyphs, hover plain mode.
 *
 * Onest has no U+2055 ⁕. The closest face-matching mark is U+002A, drawn here from
 * the variable Onest outlines instanced at weight 500 (the headline weight).
 */
const FLICKER_VOWELS = new Set(["a", "o", "e"]);
const FLICKER_SPIN_ID = "home-flicker-spin";
const FLICKER_SPIN_MS = 3200;
const FLICKER_FREQUENCY = 0.35;
const FLICKER_TRANSITION_MS = 510;
const FLICKER_HOVER_FLASH_MS = 140;
const SQUARE_COLOR = "#000000";
const SVG_NS = "http://www.w3.org/2000/svg";
/** Onest 500 asterisk advance, in em. Sidebearings stay the font’s 0.065em. */
const ONEST_ASTERISK_ADVANCE_EM = 0.43;
/** Ink center of the flipped path inside the 1em SVG (viewBox 0 0 430 1000). */
const ONEST_ASTERISK_CENTER_Y = 0.4136;
/**
 * Onest U+002A outlines at wght 500, Y-flipped into an em square so the
 * baseline sits on the SVG bottom and the mark keeps its native placement.
 */
const ONEST_ASTERISK_PATH =
  "M160.8 556.6 L98.4 510.6 L159 434.4 L65 407.8 L88.4 334.4 L180 368.4 L176 270.6 L254.2 270.6 L250.2 368.4 L341 334.4 L365.2 407.8 L271.2 434.4 L331.8 510.6 L269.4 556.6 L215.2 475.6 Z";

function asteriskSizePx(fontSize: number) {
  return {
    width: fontSize * ONEST_ASTERISK_ADVANCE_EM,
    height: fontSize,
  };
}

/** Pin the SVG in px so a missing em size cannot fall back to the 300×150 default. */
function sizeAsteriskSvg(svg: SVGSVGElement, fontSize: number) {
  const { width, height } = asteriskSizePx(fontSize);
  const widthPx = `${width}px`;
  const heightPx = `${height}px`;
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.style.width = widthPx;
  svg.style.height = heightPx;
  svg.style.maxWidth = widthPx;
  svg.style.maxHeight = heightPx;
}

function createAsteriskSvg(fontSize: number) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("data-flicker-asterisk", "");
  svg.setAttribute("viewBox", "0 0 430 1000");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.style.display = "block";
  svg.style.overflow = "visible";
  sizeAsteriskSvg(svg, fontSize);
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", ONEST_ASTERISK_PATH);
  path.setAttribute("fill", "currentColor");
  svg.appendChild(path);
  return svg;
}

function measureBaselineFromTop(span: HTMLElement) {
  const probe = document.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText =
    "display:inline-block;width:0;height:0;overflow:hidden;vertical-align:baseline;padding:0;margin:0;border:0;";
  span.appendChild(probe);
  const offset = probe.getBoundingClientRect().top - span.getBoundingClientRect().top;
  probe.remove();
  return offset;
}

function stopFlickerSpin(span: HTMLElement) {
  for (const animation of span.getAnimations()) {
    if (animation.id === FLICKER_SPIN_ID) animation.cancel();
  }
  span.style.animation = "";
  span.style.transform = "";
}

function startFlickerSpin(span: HTMLElement) {
  const existing = span.getAnimations().find((animation) => animation.id === FLICKER_SPIN_ID);
  if (existing) {
    if (existing.playState === "running") return;
    if (existing.playState === "paused") {
      existing.play();
      return;
    }
    existing.cancel();
  }
  span.style.animation = "none";
  const animation = span.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    { duration: FLICKER_SPIN_MS, iterations: Infinity, easing: "linear" },
  );
  animation.id = FLICKER_SPIN_ID;
}

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j]!, next[i]!];
  }
  return next;
}

function startFlicker(h1: HTMLElement) {
  const wordSpans = [...h1.querySelectorAll<HTMLElement>("[data-flicker-word]")];
  if (!wordSpans.length) return () => {};

  type Letter = { span: HTMLElement; ch: string };
  const letters: Letter[] = [];
  // Unitless leading (e.g. 1.2) inherits as a multiplier. Pin each letter to the
  // heading's used line-height so an asterisk SVG cannot grow the line box.
  const lineBox = getComputedStyle(h1).lineHeight;
  const fontSize = parseFloat(getComputedStyle(h1).fontSize);

  for (const word of wordSpans) {
    // A previous run may have left SVG asterisks in the word. Rebuild from the
    // original letters so a restart cannot drop vowels or keep a stale glyph.
    const text = word.dataset.flickerText ?? word.textContent ?? "";
    word.dataset.flickerText = text;
    word.textContent = "";
    for (const ch of text) {
      const span = document.createElement("span");
      span.textContent = ch;
      span.style.display = "inline-block";
      span.style.position = "relative";
      span.style.font = "inherit";
      span.style.letterSpacing = "inherit";
      span.style.lineHeight = lineBox;
      span.style.height = lineBox;
      // Same-height inline-blocks: top alignment keeps the line box stable.
      span.style.verticalAlign = "top";
      word.appendChild(span);
      if (FLICKER_VOWELS.has(ch)) letters.push({ span, ch });
    }
  }

  if (!letters.length) return () => {};

  const baselineFromTop = measureBaselineFromTop(letters[0]!.span);

  const glyphs = new Set<number>();
  const toGlyph = new Set<number>();
  const fromGlyph = new Set<number>();
  const pending = new Set<number>();
  const pendingToGlyph = new Set<number>();
  const settleTimers = new Map<number, number>();
  const delayTimers = new Map<number, number>();
  let mode: "none" | "flashing" | "plain" = "none";
  let hoverFlash = new Set<number>();
  let savedOnHover = new Set<number>();
  let restoreQueue: number[] = [];
  let restoring = false;
  let tickTimer: number | null = null;
  let hoverTimer: number | null = null;
  let restoreTimer: number | null = null;
  let guardTimer: number | null = null;
  let inView = false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const alignAsterisk = (span: HTMLElement, svg: SVGSVGElement) => {
    sizeAsteriskSvg(svg, fontSize);
    // SVG em-square baseline is the bottom edge; park that on the letter baseline.
    svg.style.marginTop = `${baselineFromTop - fontSize}px`;
    // SVG elements do not expose offsetLeft, and transformed bounding boxes
    // move while the span spins. Place the pivot from the pinned SVG box.
    const padLeft = parseFloat(getComputedStyle(span).paddingLeft) || 0;
    const marginTop = baselineFromTop - fontSize;
    const originX = padLeft + (fontSize * ONEST_ASTERISK_ADVANCE_EM) / 2;
    const originY = marginTop + ONEST_ASTERISK_CENTER_Y * fontSize;
    span.style.transformOrigin = `${originX}px ${originY}px`;
  };

  const clearSpan = (span: HTMLElement) => {
    stopFlickerSpin(span);
    span.style.fontFamily = "";
    span.style.fontSize = "";
    span.style.color = "";
    span.style.backgroundColor = "";
    span.style.borderRadius = "";
    span.style.padding = "";
    span.style.height = lineBox;
    span.style.transformOrigin = "";
  };

  const paintAsterisk = (span: HTMLElement, flashing: boolean) => {
    let svg = span.querySelector<SVGSVGElement>("[data-flicker-asterisk]");
    if (!svg) {
      span.replaceChildren(createAsteriskSvg(fontSize));
      svg = span.querySelector<SVGSVGElement>("[data-flicker-asterisk]");
    }
    if (!svg) return;
    sizeAsteriskSvg(svg, fontSize);
    span.style.lineHeight = lineBox;
    span.style.height = lineBox;
    span.style.verticalAlign = "top";
    span.style.display = "inline-block";
    span.style.overflow = "visible";
    if (flashing) {
      stopFlickerSpin(span);
      span.style.color = "#FFFFFF";
      span.style.backgroundColor = "#000000";
      span.style.borderRadius = "2px";
      span.style.padding = "0 0.08em";
    } else {
      span.style.color = SQUARE_COLOR;
      span.style.backgroundColor = "transparent";
      span.style.borderRadius = "0";
      span.style.padding = "0";
      if (reduced) stopFlickerSpin(span);
    }
    alignAsterisk(span, svg);
    if (!flashing && !reduced) startFlickerSpin(span);
  };

  const paint = () => {
    letters.forEach((letter, index) => {
      if (mode === "plain") {
        letter.span.textContent = letter.ch;
        clearSpan(letter.span);
        return;
      }
      // Hover blink: inverted black box on current glyphs, then plain letters.
      if (mode === "flashing" && hoverFlash.has(index)) {
        paintAsterisk(letter.span, true);
        return;
      }
      // Idle transition → glyph: letter sits in the inverted box first.
      if (toGlyph.has(index)) {
        letter.span.textContent = letter.ch;
        letter.span.style.fontFamily = "";
        letter.span.style.display = "inline-block";
        letter.span.style.backgroundColor = "#000000";
        letter.span.style.color = "#FFFFFF";
        letter.span.style.borderRadius = "2px";
        letter.span.style.padding = "0 0.08em";
        stopFlickerSpin(letter.span);
        return;
      }
      // Idle transition ← glyph: asterisk sits in the inverted box first.
      if (fromGlyph.has(index)) {
        paintAsterisk(letter.span, true);
        return;
      }
      if (glyphs.has(index)) {
        paintAsterisk(letter.span, false);
        return;
      }
      letter.span.textContent = letter.ch;
      clearSpan(letter.span);
    });
  };

  const clearTickTimer = () => {
    if (tickTimer != null) {
      window.clearTimeout(tickTimer);
      tickTimer = null;
    }
  };
  const clearHoverTimer = () => {
    if (hoverTimer != null) {
      window.clearTimeout(hoverTimer);
      hoverTimer = null;
    }
  };
  const clearRestoreTimer = () => {
    if (restoreTimer != null) {
      window.clearTimeout(restoreTimer);
      restoreTimer = null;
    }
  };
  const clearGuardTimer = () => {
    if (guardTimer != null) {
      window.clearInterval(guardTimer);
      guardTimer = null;
    }
  };
  const clearAllTransitionTimers = () => {
    settleTimers.forEach((id) => window.clearTimeout(id));
    delayTimers.forEach((id) => window.clearTimeout(id));
    settleTimers.clear();
    delayTimers.clear();
  };

  const scheduleTick = () => {
    clearTickTimer();
    if (!inView || mode === "plain" || reduced) return;
    const delay = 400 + Math.random() * 900;
    tickTimer = window.setTimeout(() => {
      tickTimer = null;
      tick();
      scheduleTick();
    }, delay);
  };

  const beginToGlyph = (index: number) => {
    if (mode !== "none") return;
    if (glyphs.has(index) || toGlyph.has(index) || fromGlyph.has(index)) return;
    if (toGlyph.size + fromGlyph.size >= 2) {
      pendingToGlyph.add(index);
      return;
    }
    toGlyph.add(index);
    pending.delete(index);
    paint();
    const timer = window.setTimeout(() => {
      settleTimers.delete(index);
      toGlyph.delete(index);
      glyphs.add(index);
      paint();
      while (pendingToGlyph.size && toGlyph.size + fromGlyph.size < 2) {
        const next = pendingToGlyph.values().next().value as number;
        pendingToGlyph.delete(next);
        if (!glyphs.has(next)) beginToGlyph(next);
      }
    }, FLICKER_TRANSITION_MS);
    settleTimers.set(index, timer);
  };

  const beginFromGlyph = (index: number) => {
    if (mode !== "none") return;
    if (!glyphs.has(index) || fromGlyph.has(index)) return;
    if (toGlyph.size + fromGlyph.size >= 2) {
      pending.add(index);
      return;
    }
    glyphs.delete(index);
    fromGlyph.add(index);
    paint();
    const timer = window.setTimeout(() => {
      settleTimers.delete(index);
      fromGlyph.delete(index);
      paint();
      while (pending.size && toGlyph.size + fromGlyph.size < 2) {
        const next = pending.values().next().value as number;
        pending.delete(next);
        if (glyphs.has(next)) beginFromGlyph(next);
      }
      while (pendingToGlyph.size && toGlyph.size + fromGlyph.size < 2) {
        const next = pendingToGlyph.values().next().value as number;
        pendingToGlyph.delete(next);
        if (!glyphs.has(next)) beginToGlyph(next);
      }
    }, FLICKER_TRANSITION_MS);
    settleTimers.set(index, timer);
  };

  const tick = () => {
    if (mode === "plain" || !inView) return;
    if (Math.random() > FLICKER_FREQUENCY) return;

    if (glyphs.size >= 3) {
      const list = shuffle([...glyphs]);
      if (list[0] != null) beginFromGlyph(list[0]);
      return;
    }

    const candidates = letters
      .map((_, i) => i)
      .filter((i) => !glyphs.has(i) && !toGlyph.has(i) && !fromGlyph.has(i));
    if (!candidates.length) return;
    const pick = shuffle(candidates)[0];
    if (pick != null) beginToGlyph(pick);
  };

  const drainRestoreQueue = () => {
    if (!restoreQueue.length) {
      restoring = false;
      mode = "none";
      paint();
      scheduleTick();
      return;
    }
    const index = restoreQueue.shift()!;
    beginToGlyph(index);
    clearRestoreTimer();
    restoreTimer = window.setTimeout(() => {
      restoreTimer = null;
      drainRestoreQueue();
    }, 80);
  };

  const onEnter = () => {
    clearTickTimer();
    clearRestoreTimer();
    clearAllTransitionTimers();
    // Framer saves settled glyphs + in-flight fromGlyph indices, then flashes those.
    savedOnHover = new Set([...glyphs, ...fromGlyph]);
    restoreQueue = [];
    restoring = false;
    toGlyph.clear();
    fromGlyph.clear();
    pending.clear();
    pendingToGlyph.clear();

    const flashTargets = [...savedOnHover];
    if (flashTargets.length > 0) {
      mode = "flashing";
      hoverFlash = new Set(flashTargets);
      paint();
      clearHoverTimer();
      hoverTimer = window.setTimeout(() => {
        hoverTimer = null;
        mode = "plain";
        glyphs.clear();
        hoverFlash = new Set();
        paint();
      }, FLICKER_HOVER_FLASH_MS);
    } else {
      // No glyphs to blink — go straight to plain letters (Framer behavior).
      mode = "plain";
      glyphs.clear();
      hoverFlash = new Set();
      paint();
    }
  };

  const onLeave = () => {
    clearHoverTimer();
    clearRestoreTimer();
    mode = "none";
    hoverFlash = new Set();
    paint();
    const saved = [...savedOnHover];
    savedOnHover = new Set();
    if (saved.length > 0) {
      restoring = true;
      restoreQueue = saved;
      drainRestoreQueue();
    } else {
      restoring = false;
      restoreQueue = [];
      scheduleTick();
    }
  };

  const io = new IntersectionObserver(
    ([entry]) => {
      inView = entry?.isIntersecting ?? false;
      if (inView && !restoring && mode !== "plain") scheduleTick();
      else clearTickTimer();
    },
    { threshold: 0.2 },
  );
  io.observe(h1);

  h1.addEventListener("pointerenter", onEnter);
  h1.addEventListener("pointerleave", onLeave);
  paint();

  // Recover if a paint is skipped or an SVG loses its pinned size.
  guardTimer = window.setInterval(() => {
    const { width, height } = asteriskSizePx(fontSize);
    for (const svg of h1.querySelectorAll<SVGSVGElement>("[data-flicker-asterisk]")) {
      const box = svg.getBoundingClientRect();
      const laidOutW = svg.width.baseVal.value;
      const laidOutH = svg.height.baseVal.value;
      if (
        Math.abs(laidOutW - width) > 0.5 ||
        Math.abs(laidOutH - height) > 0.5 ||
        box.width > height * 1.6 ||
        box.height > height * 1.6
      ) {
        sizeAsteriskSvg(svg, fontSize);
      }
    }
    paint();
  }, 400);

  return () => {
    io.disconnect();
    clearTickTimer();
    clearHoverTimer();
    clearRestoreTimer();
    clearGuardTimer();
    clearAllTransitionTimers();
    h1.removeEventListener("pointerenter", onEnter);
    h1.removeEventListener("pointerleave", onLeave);
    for (const word of wordSpans) {
      const text = word.dataset.flickerText;
      if (text != null) word.textContent = text;
    }
  };
}

export function FlickerHeading({
  words,
  className,
}: {
  words: string[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    let started = false;
    let stop = () => {};
    const start = () => {
      if (cancelled || started || !ref.current) return;
      started = true;
      stop = startFlicker(ref.current);
    };
    if (document.fonts?.ready) {
      void document.fonts.ready.then(start);
    } else {
      start();
    }
    return () => {
      cancelled = true;
      stop();
    };
  }, [words]);

  return (
    <h1
      ref={ref}
      className={className}
      style={{ userSelect: "text", WebkitUserSelect: "text" }}
    >
      {words.flatMap((word, index) => {
        const prev = words[index - 1];
        const needsSpace = index > 0 && !(prev?.endsWith("-") ?? false);
        const nodes = [];
        if (needsSpace) nodes.push(" ");
        nodes.push(
          <span
            key={`${word}-${index}`}
            data-flicker-word
            className="inline-block whitespace-nowrap"
          >
            {word}
          </span>,
        );
        return nodes;
      })}
    </h1>
  );
}
