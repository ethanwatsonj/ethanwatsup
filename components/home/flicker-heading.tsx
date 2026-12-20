"use client";

import { useEffect, useRef } from "react";

/**
 * Exact port of Framer home flicker (module -Id8rlK1…):
 * vowels a/o/e → asterisk, 510ms inverted flash, max 3 glyphs, hover plain mode.
 * The mark is a sharp six-arm asterisk, drawn as SVG and sized like a lowercase letter.
 */
const FLICKER_VOWELS = new Set(["a", "o", "e"]);
const FLICKER_SPIN_ID = "home-flicker-spin";
const FLICKER_SPIN_MS = 3200;
const FLICKER_FREQUENCY = 0.35;
const FLICKER_TRANSITION_MS = 510;
const FLICKER_HOVER_FLASH_MS = 140;
const SVG_NS = "http://www.w3.org/2000/svg";
/**
 * Tip-to-tip height. The arms keep this span so the mark stays the lowercase
 * size already approved, with the ends overshooting x-height like round letters.
 */
const ASTERISK_HEIGHT_EM = 0.583;
/** Drop the lower end past the baseline so the mark sits with the letters. */
const ASTERISK_DROP_EM = 0.014;
/** Arm thickness, under the Onest 500 stem so the joined center stays close to the letters. */
const ASTERISK_STROKE_EM = 0.094;
/** Extra advance on each side so the mark sits with the letters’ sidebearings. */
const ASTERISK_SIDE_EM = 0.035;
/** Shift the mark right so the left gap matches the right gap between neighboring letters. */
const ASTERISK_NUDGE_EM = 0.014;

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
  // Call only while the mark is unrotated. A spinning rect is the rotated box.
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
  // Three straight bars, even thickness, square ends, 60° apart: a six-arm asterisk.
  const half = ((ASTERISK_STROKE_EM / 2) / ASTERISK_HEIGHT_EM) * 100;
  for (const angle of [0, 60, 120]) {
    const arm = document.createElementNS(SVG_NS, "rect");
    arm.setAttribute("x", String(50 - half));
    arm.setAttribute("y", "0");
    arm.setAttribute("width", String(half * 2));
    arm.setAttribute("height", "100");
    arm.setAttribute("fill", "currentColor");
    arm.setAttribute("shape-rendering", "geometricPrecision");
    if (angle) arm.setAttribute("transform", `rotate(${angle} 50 50)`);
    svg.appendChild(arm);
  }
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

    const spinning = span
      .getAnimations()
      .some((animation) => animation.id === FLICKER_SPIN_ID && animation.playState === "running");
    const { width: drawnWidth, height: drawnHeight } = asteriskSize(fontSize);
    // Leave a running spin alone. Rewriting its layout was restarting the turn.
    if (
      spinning &&
      !flashing &&
      svg.width.baseVal.value === drawnWidth &&
      svg.height.baseVal.value === drawnHeight
    ) {
      return;
    }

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
    // Keep the same slot in the flash and the spin so the mark's center stays put.
    const box = Math.max(slot, width) + gap * 2;
    span.style.width = `${box}px`;
    const nudge = snapPx(fontSize * ASTERISK_NUDGE_EM);
    svg.style.marginLeft = `${(box - width) / 2 + nudge}px`;
    // The lowest square end sits on the SVG bottom. Drop that end just past the baseline.
    const drop = snapPx(fontSize * ASTERISK_DROP_EM);
    svg.style.marginTop = `${baseline - height + drop}px`;
    snapAsterisk(svg);
    const markLeft = parseFloat(svg.style.marginLeft) || 0;
    const markTop = parseFloat(svg.style.marginTop) || 0;
    span.style.transformOrigin = `${markLeft + width / 2}px ${markTop + height / 2}px`;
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
    if (!restoring) scheduleTick();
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
