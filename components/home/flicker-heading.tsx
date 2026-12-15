"use client";

import { useEffect, useRef } from "react";

/**
 * Exact port of Framer home flicker (module -Id8rlK1…):
 * vowels a/o/e → asterisk, 510ms inverted flash, max 3 glyphs, hover plain mode.
 * The mark is a rounded six-point asterisk, drawn as SVG so it keeps the headline’s size.
 */
const FLICKER_VOWELS = new Set(["a", "o", "e"]);
const FLICKER_SPIN_ID = "home-flicker-spin";
const FLICKER_SPIN_MS = 3200;
const FLICKER_FREQUENCY = 0.35;
const FLICKER_TRANSITION_MS = 510;
const FLICKER_HOVER_FLASH_MS = 140;
const SVG_NS = "http://www.w3.org/2000/svg";
/** Onest lowercase x-height. The rounded six-point mark is drawn to this height. */
const ASTERISK_HEIGHT_EM = 0.527;
/** Extra advance on each side so the mark sits with the letters’ sidebearings. */
const ASTERISK_SIDE_EM = 0.05;
/**
 * Rounded six-point asterisk in a 100×100 box, one arm pointing up.
 * Arms flare toward rounded tips, and the joins between arms are curved.
 */
const ASTERISK_PATH =
  "M49.99 0.00 L51.77 0.03 L53.52 0.07 L55.22 0.18 L56.83 0.46 L58.34 0.96 L59.70 1.76 L60.84 3.03 L61.68 5.31 L61.47 10.97 L60.21 18.56 L58.72 25.34 L57.72 29.83 L57.09 32.87 L56.69 35.16 L57.06 37.84 L59.55 36.74 L61.34 35.22 L63.63 33.19 L66.95 30.19 L72.07 25.51 L78.05 20.58 L82.82 17.57 L85.22 17.17 L86.89 17.52 L88.28 18.28 L89.47 19.32 L90.51 20.59 L91.48 22.00 L92.41 23.48 L93.30 24.99 L94.16 26.55 L95.00 28.09 L95.75 29.62 L96.33 31.15 L96.64 32.71 L96.62 34.28 L96.10 35.90 L94.55 37.78 L89.55 40.42 L82.33 43.11 L75.72 45.21 L71.33 46.60 L68.38 47.58 L66.20 48.37 L64.06 50.02 L66.26 51.63 L68.48 52.43 L71.37 53.40 L75.64 54.78 L82.25 56.87 L89.51 59.57 L94.49 62.21 L96.04 64.08 L96.57 65.72 L96.61 67.29 L96.30 68.85 L95.73 70.38 L94.99 71.92 L94.17 73.47 L93.30 75.00 L92.39 76.51 L91.47 78.01 L90.53 79.43 L89.49 80.70 L88.30 81.75 L86.93 82.52 L85.26 82.88 L82.87 82.46 L78.07 79.45 L72.12 74.56 L67.01 69.88 L63.60 66.77 L61.29 64.71 L59.51 63.22 L57.02 62.18 L56.71 64.90 L57.13 67.21 L57.74 70.21 L58.69 74.59 L60.17 81.36 L61.46 89.00 L61.67 94.64 L60.83 96.92 L59.68 98.18 L58.33 99.01 L56.83 99.52 L55.21 99.79 L53.50 99.93 L51.77 99.99 L50.01 100.00 L48.23 99.97 L46.48 99.93 L44.78 99.82 L43.17 99.54 L41.66 99.04 L40.30 98.24 L39.16 96.97 L38.32 94.69 L38.53 89.03 L39.79 81.44 L41.28 74.66 L42.28 70.17 L42.91 67.13 L43.31 64.84 L42.94 62.16 L40.45 63.26 L38.66 64.78 L36.37 66.81 L33.05 69.81 L27.93 74.49 L21.95 79.42 L17.18 82.43 L14.78 82.83 L13.11 82.48 L11.72 81.72 L10.53 80.68 L9.49 79.41 L8.52 78.00 L7.59 76.52 L6.70 75.01 L5.84 73.45 L5.00 71.91 L4.25 70.38 L3.67 68.85 L3.36 67.29 L3.38 65.72 L3.90 64.10 L5.45 62.22 L10.45 59.58 L17.67 56.89 L24.28 54.79 L28.67 53.40 L31.62 52.42 L33.80 51.63 L35.94 49.98 L33.74 48.37 L31.52 47.57 L28.63 46.60 L24.36 45.22 L17.75 43.13 L10.49 40.43 L5.51 37.79 L3.96 35.92 L3.43 34.28 L3.39 32.71 L3.70 31.15 L4.27 29.62 L5.01 28.08 L5.83 26.53 L6.70 25.00 L7.61 23.49 L8.53 21.99 L9.47 20.57 L10.51 19.30 L11.70 18.25 L13.07 17.48 L14.74 17.12 L17.13 17.54 L21.93 20.55 L27.88 25.44 L32.99 30.12 L36.40 33.23 L38.71 35.29 L40.49 36.78 L42.98 37.82 L43.29 35.10 L42.87 32.79 L42.26 29.79 L41.31 25.41 L39.83 18.64 L38.54 11.00 L38.33 5.36 L39.17 3.08 L40.32 1.82 L41.67 0.99 L43.17 0.48 L44.79 0.21 L46.50 0.07 L48.23 0.01 Z";

function snapPx(value: number) {
  const dpr = window.devicePixelRatio || 1;
  return Math.round(value * dpr) / dpr;
}

function asteriskSize(fontSize: number) {
  // Fractional CSS sizes get resampled and look soft. Snap to the device pixel grid.
  const size = snapPx(fontSize * ASTERISK_HEIGHT_EM);
  return { width: size, height: size };
}

function asteriskGap(fontSize: number) {
  return snapPx(fontSize * ASTERISK_SIDE_EM);
}

function sizeAsterisk(svg: SVGSVGElement, fontSize: number) {
  const { width, height } = asteriskSize(fontSize);
  const widthPx = `${width}px`;
  const heightPx = `${height}px`;
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.style.width = widthPx;
  svg.style.height = heightPx;
  svg.style.maxWidth = widthPx;
  svg.style.maxHeight = heightPx;
}

function snapAsterisk(svg: SVGSVGElement) {
  const rect = svg.getBoundingClientRect();
  const dx = snapPx(rect.left) - rect.left;
  const dy = snapPx(rect.top) - rect.top;
  if (Math.abs(dx) > 0.01) {
    svg.style.marginLeft = `${(parseFloat(svg.style.marginLeft) || 0) + dx}px`;
  }
  if (Math.abs(dy) > 0.01) {
    svg.style.marginTop = `${(parseFloat(svg.style.marginTop) || 0) + dy}px`;
  }
}

/** Keep the flash box even on both sides of the mark. */
function equalizeFlashInsets(span: HTMLElement, svg: SVGSVGElement, inset: number) {
  const svgWidth = svg.getBoundingClientRect().width;
  span.style.width = `${svgWidth + inset * 2}px`;
  const spanRect = span.getBoundingClientRect();
  const svgRect = svg.getBoundingClientRect();
  const dx = spanRect.left + inset - svgRect.left;
  if (Math.abs(dx) > 0.01) {
    svg.style.marginLeft = `${(parseFloat(svg.style.marginLeft) || 0) + dx}px`;
  }
}

function createAsterisk(fontSize: number) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("data-flicker-asterisk", "");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.style.display = "block";
  svg.style.overflow = "visible";
  svg.style.shapeRendering = "geometricPrecision";
  sizeAsterisk(svg, fontSize);
  const mark = document.createElementNS(SVG_NS, "path");
  mark.setAttribute("d", ASTERISK_PATH);
  mark.setAttribute("fill", "currentColor");
  mark.setAttribute("shape-rendering", "geometricPrecision");
  svg.appendChild(mark);
  return svg;
}

/** Distance from the letter box top to the text baseline. */
function measureBaseline(span: HTMLElement) {
  const marker = document.createElement("span");
  marker.setAttribute("aria-hidden", "true");
  marker.style.cssText =
    "display:inline-block;width:0;height:0;overflow:hidden;vertical-align:baseline;padding:0;margin:0;border:0;";
  span.appendChild(marker);
  const offset = marker.getBoundingClientRect().top - span.getBoundingClientRect().top;
  marker.remove();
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

  type Letter = { span: HTMLElement; ch: string; slot: number };
  const letters: Letter[] = [];
  // Unitless leading (e.g. 1.2) inherits as a multiplier, so a 1em glyph would
  // grow the used line box. Pin each letter to the heading's used line-height.
  const lineBox = getComputedStyle(h1).lineHeight;
  const fontSize = parseFloat(getComputedStyle(h1).fontSize);

  for (const word of wordSpans) {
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
      // Same-height inline-blocks: top alignment keeps the line box.
      span.style.verticalAlign = "top";
      word.appendChild(span);
      if (FLICKER_VOWELS.has(ch)) {
        letters.push({ span, ch, slot: span.getBoundingClientRect().width });
      }
    }
  }

  if (!letters.length) return () => {};

  const baseline = measureBaseline(letters[0]!.span);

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
  let sizeTimer: number | null = null;
  let kickTimer: number | null = null;
  let inView = false;
  /** First idle flicker is forced so load never waits on RNG. */
  let kicked = false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clearSpan = (span: HTMLElement) => {
    stopFlickerSpin(span);
    span.style.fontFamily = "";
    span.style.fontSize = "";
    span.style.color = "";
    span.style.backgroundColor = "";
    span.style.borderRadius = "";
    span.style.padding = "";
    span.style.height = lineBox;
    span.style.width = "";
    span.style.overflow = "";
    span.style.transformOrigin = "";
  };

  const paintAsterisk = (span: HTMLElement, flashing: boolean, slot: number) => {
    let svg = span.querySelector<SVGSVGElement>("[data-flicker-asterisk]");
    if (!svg) {
      span.replaceChildren(createAsterisk(fontSize));
      svg = span.querySelector<SVGSVGElement>("[data-flicker-asterisk]");
    }
    if (!svg) return;

    sizeAsterisk(svg, fontSize);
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
      // Horizontal padding plus border-box width was pushing the mark into the right edge.
      span.style.padding = "0";
    } else {
      span.style.color = "";
      span.style.backgroundColor = "transparent";
      span.style.borderRadius = "0";
      span.style.padding = "0";
      if (reduced) stopFlickerSpin(span);
    }
    sizeAsterisk(svg, fontSize);
    const { width, height } = asteriskSize(fontSize);
    const gap = asteriskGap(fontSize);
    const inset = flashing ? snapPx(fontSize * 0.08) : 0;
    // Keep a little side room so the mark doesn't crowd the neighboring letters.
    const box = flashing ? width + inset * 2 : Math.max(slot, width) + gap * 2;
    span.style.width = `${box}px`;
    svg.style.marginLeft = `${flashing ? inset : (box - width) / 2}px`;
    // The downward arm ends on the SVG bottom. Sit that point on the baseline.
    svg.style.marginTop = `${baseline - height}px`;
    snapAsterisk(svg);
    if (flashing) equalizeFlashInsets(span, svg, inset);
    span.style.transformOrigin = `${box / 2}px ${baseline - height / 2}px`;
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
        paintAsterisk(letter.span, true, letter.slot);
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
        letter.span.style.width = "";
        stopFlickerSpin(letter.span);
        return;
      }
      // Idle transition ← glyph: asterisk sits in the inverted box first.
      if (fromGlyph.has(index)) {
        paintAsterisk(letter.span, true, letter.slot);
        return;
      }
      if (glyphs.has(index)) {
        paintAsterisk(letter.span, false, letter.slot);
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
  const clearAllTransitionTimers = () => {
    settleTimers.forEach((id) => window.clearTimeout(id));
    delayTimers.forEach((id) => window.clearTimeout(id));
    settleTimers.clear();
    delayTimers.clear();
  };

  const scheduleTick = () => {
    clearTickTimer();
    if (!inView || mode === "plain" || reduced) return;
    // First delay stays well under 2s; later ticks keep the Framer cadence.
    const delay = kicked ? 400 + Math.random() * 900 : 200 + Math.random() * 800;
    tickTimer = window.setTimeout(() => {
      tickTimer = null;
      tick();
      scheduleTick();
    }, delay);
  };

  const beginToGlyph = (index: number) => {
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
    const force = !kicked;
    if (!force && Math.random() > FLICKER_FREQUENCY) return;
    kicked = true;

    if (!force && glyphs.size >= 3) {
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
    window.setTimeout(drainRestoreQueue, 80);
  };

  const onEnter = () => {
    clearTickTimer();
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

  // Don't wait on the first IO callback — hero heading is usually already visible.
  {
    const rect = h1.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const visible = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
    if (visible >= rect.height * 0.2) {
      inView = true;
      scheduleTick();
    }
  }

  // Hard cap: if RNG/IO never kicked, force the first flicker within 2s.
  kickTimer = window.setTimeout(() => {
    kickTimer = null;
    if (kicked || reduced || mode === "plain") return;
    if (!inView) {
      const rect = h1.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const visible = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      inView = visible >= rect.height * 0.2;
    }
    if (!inView) return;
    kicked = true;
    const candidates = letters
      .map((_, i) => i)
      .filter((i) => !glyphs.has(i) && !toGlyph.has(i) && !fromGlyph.has(i));
    const pick = shuffle(candidates)[0];
    if (pick != null) beginToGlyph(pick);
    if (!restoring && mode !== "plain") scheduleTick();
  }, 2000);

  h1.addEventListener("pointerenter", onEnter);
  h1.addEventListener("pointerleave", onLeave);
  paint();

  // SVGs can fall back to the replaced-element default size; pin them to the em box.
  sizeTimer = window.setInterval(() => {
    const { width, height } = asteriskSize(fontSize);
    for (const svg of h1.querySelectorAll<SVGSVGElement>("[data-flicker-asterisk]")) {
      const box = svg.getBoundingClientRect();
      const drawnW = svg.width.baseVal.value;
      const drawnH = svg.height.baseVal.value;
      if (
        Math.abs(drawnW - width) > 0.5 ||
        Math.abs(drawnH - height) > 0.5 ||
        box.width > 1.6 * height ||
        box.height > 1.6 * height
      ) {
        sizeAsterisk(svg, fontSize);
      }
    }
    paint();
  }, 400);

  return () => {
    io.disconnect();
    clearTickTimer();
    clearHoverTimer();
    clearAllTransitionTimers();
    if (kickTimer != null) {
      window.clearTimeout(kickTimer);
      kickTimer = null;
    }
    if (sizeTimer != null) {
      window.clearInterval(sizeTimer);
      sizeTimer = null;
    }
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
    let stop = () => {};
    const start = () => {
      if (cancelled || !ref.current) return;
      stop = startFlicker(ref.current);
    };
    if (document.fonts?.ready) void document.fonts.ready.then(start);
    else start();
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
