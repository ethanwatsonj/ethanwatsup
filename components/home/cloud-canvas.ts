/** Pixel-cloud hero canvas — ported from gold page module (exact params). */

type Puff = { cx: number; cy: number; rx: number; ry: number; seed: number };
type Cloud = {
  offset: number;
  rowFrac: number;
  flatW: number;
  bodyH: number;
  speedMul: number;
  puffs: Puff[];
};

const CELL = 8;
const STEP = 10;
const SPEED = 1.35;
const ROW_BIAS = 0.42;
const FADE_ROWS = 14;
const BG = "#ffffff"; // same as the page background
const PERIOD = 288;
const SHADES = [94, 95, 97].map((v) => {
  const c = Math.round((v / 100) * 255);
  return { r: c, g: c, b: c };
});

const CLOUDS: Cloud[] = [
  {
    offset: 16,
    rowFrac: 0.78,
    flatW: 72,
    bodyH: 10,
    speedMul: 1,
    puffs: [
      { cx: -26, cy: -10, rx: 20, ry: 14, seed: 1.1 },
      { cx: -8, cy: -18, rx: 18, ry: 16, seed: 2.4 },
      { cx: 14, cy: -12, rx: 22, ry: 13, seed: 3.7 },
      { cx: 2, cy: -24, rx: 14, ry: 11, seed: 0.6 },
      { cx: -18, cy: -22, rx: 11, ry: 9, seed: 4.2 },
    ],
  },
  {
    offset: 112,
    rowFrac: 0.88,
    flatW: 56,
    bodyH: 9,
    speedMul: 0.85,
    puffs: [
      { cx: -18, cy: -11, rx: 17, ry: 12, seed: 5.3 },
      { cx: 2, cy: -20, rx: 19, ry: 15, seed: 1.8 },
      { cx: 20, cy: -9, rx: 14, ry: 10, seed: 6.1 },
      { cx: -6, cy: -16, rx: 12, ry: 8, seed: 2.9 },
    ],
  },
  {
    offset: 192,
    rowFrac: 0.72,
    flatW: 80,
    bodyH: 11,
    speedMul: 1.1,
    puffs: [
      { cx: -30, cy: -11, rx: 18, ry: 13, seed: 0.4 },
      { cx: -12, cy: -22, rx: 21, ry: 14, seed: 3.2 },
      { cx: 10, cy: -16, rx: 17, ry: 15, seed: 7.5 },
      { cx: 26, cy: -8, rx: 15, ry: 11, seed: 4.8 },
      { cx: -2, cy: -28, rx: 13, ry: 10, seed: 2.1 },
      { cx: 18, cy: -24, rx: 10, ry: 8, seed: 5.9 },
    ],
  },
];

function fade(t: number) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}
function lerp(a: number, b: number, t: number) {
  return a + t * (b - a);
}
function grad(hash: number, x: number, y: number) {
  const h = hash & 3;
  const u = h < 2 ? x : y;
  const v = h < 2 ? y : x;
  return (h & 1 ? -u : u) + (h & 2 ? -v : v);
}
function soft(v: number) {
  return Math.max(0, Math.min(1, v)) ** 0.55;
}

function makePerm() {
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

function noise2(X: Uint8Array, x: number, y: number) {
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

function puffCoverage(X: Uint8Array, x: number, y: number, puff: Puff) {
  const nx = x / puff.rx;
  const ny = y / puff.ry;
  const d = Math.sqrt(nx * nx + ny * ny);
  if (d < 0.001) return soft(1);
  const ang = Math.atan2(y, x);
  const wobble =
    1 +
    noise2(X, Math.cos(ang) * 1.6 + puff.seed * 3.1, Math.sin(ang) * 1.6 + puff.seed * 2.7) *
      0.22 +
    noise2(X, Math.cos(ang * 2.1) * 2.8 + puff.seed, Math.sin(ang * 1.7) * 2.8 - puff.seed) * 0.12;
  const radius = Math.max(0.55, wobble);
  if (d >= radius) return 0;
  return soft(1 - d / radius);
}

function bodyCoverage(x: number, y: number, halfW: number, bodyH: number) {
  if (y > FADE_ROWS || y < -(bodyH - 1) || Math.abs(x) >= halfW) return 0;
  const edge = soft((halfW - Math.abs(x)) / halfW);
  const vertical = y >= 0 ? 0.22 : (bodyH - 1 + y + 0.5) / (bodyH + 0.5);
  return Math.min(edge, soft(Math.max(0, vertical)));
}

function rowFade(row: number) {
  if (row <= -FADE_ROWS * 0.35) return 1;
  const t = 1 - (row + FADE_ROWS * 0.35) / (FADE_ROWS * 1.35);
  return soft(Math.max(0, Math.min(1, t)));
}

function bottomFade(row: number, rows: number) {
  const start = rows - FADE_ROWS;
  if (row < start) return 1;
  return soft(Math.max(0, Math.min(1, 1 - (row - start) / Math.max(1, FADE_ROWS))));
}

function shadeColor(X: Uint8Array, amount: number, col: number, row: number) {
  if (amount <= 0.04) return null;
  const n = noise2(X, col * 0.35 + 17.3, row * 0.35 + 9.1) * 0.14;
  const t = Math.max(0, Math.min(1, amount + n));
  const eased = t ** 0.85;
  const a = soft((t - 0.04) / 0.42);
  if (a <= 0) return null;
  const mix =
    eased < 0.5
      ? {
          r: lerp(SHADES[2].r, SHADES[1].r, eased / 0.5),
          g: lerp(SHADES[2].g, SHADES[1].g, eased / 0.5),
          b: lerp(SHADES[2].b, SHADES[1].b, eased / 0.5),
        }
      : {
          r: lerp(SHADES[1].r, SHADES[0].r, (eased - 0.5) / 0.5),
          g: lerp(SHADES[1].g, SHADES[0].g, (eased - 0.5) / 0.5),
          b: lerp(SHADES[1].b, SHADES[0].b, (eased - 0.5) / 0.5),
        };
  return `rgba(${Math.round(mix.r)}, ${Math.round(mix.g)}, ${Math.round(mix.b)}, ${a})`;
}

function sample(
  X: Uint8Array,
  col: number,
  row: number,
  time: number,
  rows: number,
  cols: number,
) {
  let amount = 0;
  const fadeY = bottomFade(row, rows);
  if (fadeY <= 0) return null;
  for (const cloud of CLOUDS) {
    const baseRow = Math.floor((cloud.rowFrac + ROW_BIAS) * rows);
    const drift = time * SPEED * cloud.speedMul;
    for (let copy = -1; copy <= Math.ceil(cols / PERIOD) + 1; copy++) {
      const x = col - (copy * PERIOD + cloud.offset - drift);
      const y = row - baseRow;
      const rf = rowFade(y) * fadeY;
      if (rf <= 0) continue;
      const wobble = noise2(X, col * 0.15 + cloud.offset, row * 0.1 + time * 0.05) * 1.2;
      let local = bodyCoverage(x, y, cloud.flatW / 2 + wobble, cloud.bodyH);
      for (const puff of cloud.puffs) {
        local = Math.max(local, puffCoverage(X, x - puff.cx, y - puff.cy, puff));
      }
      amount = Math.max(amount, local * rf);
    }
  }
  return shadeColor(X, amount, col, row);
}

export function startCloudCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const X = makePerm();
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
  };

  const draw = () => {
    if (width <= 0 || height <= 0) return;
    const cols = Math.ceil(width / STEP);
    const rows = Math.ceil(height / STEP);
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, width, height);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const color = sample(X, col, row, time, rows, cols);
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(col * STEP, row * STEP, CELL, CELL);
      }
    }
  };

  const loop = (stamp: number) => {
    if (last) {
      const delta = stamp - last;
      if (delta > 0 && delta < 250) time += delta / 1000;
    }
    last = stamp;
    // Re-measure until we have a real box (covers first paint / font shifts).
    if (width <= 0 || height <= 0) resize();
    draw();
    raf = requestAnimationFrame(loop);
  };

  resize();
  const ro = new ResizeObserver(() => resize());
  if (canvas.parentElement) ro.observe(canvas.parentElement);
  ro.observe(canvas);
  window.addEventListener("resize", resize);
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener("resize", resize);
  };
}
