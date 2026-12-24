/** The pixel grid shared by the home page clouds and the Lab rain. */

const CELL = 8;
const STEP = 10;
const BG = "#ffffff"; // same as the page background

export function fade(t: number) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}
export function lerp(a: number, b: number, t: number) {
  return a + t * (b - a);
}
function grad(hash: number, x: number, y: number) {
  const h = hash & 3;
  const u = h < 2 ? x : y;
  const v = h < 2 ? y : x;
  return (h & 1 ? -u : u) + (h & 2 ? -v : v);
}
export function soft(v: number) {
  return Math.max(0, Math.min(1, v)) ** 0.55;
}

export function makePerm() {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  const X = new Uint8Array(512);
  for (let i = 0; i < 512; i++) X[i] = p[i & 255];
  return X;
}

export function noise2(X: Uint8Array, x: number, y: number) {
  const xi = Math.floor(x) & 255;
  const yi = Math.floor(y) & 255;
  const xf = x - Math.floor(x);
  const yf = y - Math.floor(y);
  const u = fade(xf);
  const v = fade(yf);
  const aa = X[xi] + yi;
  const ab = X[xi] + yi + 1;
  const ba = X[xi + 1] + yi;
  const bb = X[xi + 1] + yi + 1;
  return lerp(
    lerp(grad(X[aa], xf, yf), grad(X[ba], xf - 1, yf), u),
    lerp(grad(X[ab], xf, yf - 1), grad(X[bb], xf - 1, yf - 1), u),
    v,
  );
}

/**
 * Fills one grid cell, or a solid bar of several rows when `span` is above 1.
 * `inset` shrinks it on every side, in pixels.
 */
export function paintCell(
  ctx: CanvasRenderingContext2D,
  col: number,
  row: number,
  color: string,
  span = 1,
  inset = 0,
) {
  ctx.fillStyle = color;
  ctx.fillRect(
    col * STEP + inset,
    row * STEP + inset,
    CELL - inset * 2,
    span * STEP - (STEP - CELL) - inset * 2,
  );
}

export type PixelFrame = {
  cols: number;
  rows: number;
  /** Seconds of animation so far, and since the previous frame. */
  time: number;
  delta: number;
};

/**
 * Keeps the canvas the size of its parent and calls `draw` on every frame.
 * With `still`, it draws only when the size changes.
 */
export function startPixelCanvas(
  canvas: HTMLCanvasElement,
  draw: (ctx: CanvasRenderingContext2D, frame: PixelFrame) => void,
  { still = false }: { still?: boolean } = {},
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  let raf = 0;
  let last = 0;
  let time = 0;
  let width = 0;
  let height = 0;
  let dpr = 1;

  const measureTarget = () => {
    const parent = canvas.parentElement;
    if (parent) {
      const rect = parent.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) return rect;
    }
    // Fall back to the hero band if the direct parent hasn't laid out yet.
    const band = canvas.closest("[data-hero-band]") ?? canvas.parentElement;
    return (band ?? canvas).getBoundingClientRect();
  };

  const paint = (delta: number) => {
    if (width <= 0 || height <= 0) return;
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, width, height);
    draw(ctx, {
      cols: Math.ceil(width / STEP),
      rows: Math.ceil(height / STEP),
      time,
      delta,
    });
  };

  const resize = () => {
    const rect = measureTarget();
    const nextW = Math.max(0, rect.width);
    const nextH = Math.max(0, rect.height);
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    if (nextW === width && nextH === height && nextDpr === dpr) return;
    width = nextW;
    height = nextH;
    dpr = nextDpr;
    if (width <= 0 || height <= 0) return;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (still) paint(0);
  };

  const loop = (stamp: number) => {
    let delta = 0;
    if (last) {
      const elapsed = stamp - last;
      if (elapsed > 0 && elapsed < 250) delta = elapsed / 1000;
    }
    time += delta;
    last = stamp;
    // Re-measure until we have a real box (covers first paint / font shifts).
    if (width <= 0 || height <= 0) resize();
    paint(delta);
    raf = requestAnimationFrame(loop);
  };

  resize();
  const ro = new ResizeObserver(() => resize());
  if (canvas.parentElement) ro.observe(canvas.parentElement);
  ro.observe(canvas);
  window.addEventListener("resize", resize);
  // Draw right away, so moving between pages never shows an empty frame
  if (!still) {
    paint(0);
    raf = requestAnimationFrame(loop);
  }

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener("resize", resize);
  };
}
