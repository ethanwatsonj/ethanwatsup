/** Pixel-cloud hero canvas — ported from gold page module (exact params). */

import {
  fade,
  lerp,
  makePerm,
  noise2,
  paintCell,
  soft,
  startPixelCanvas,
} from "@/components/pixel-canvas";

type Puff = { cx: number; cy: number; rx: number; ry: number; seed: number };
type Cloud = {
  offset: number;
  rowFrac: number;
  flatW: number;
  bodyH: number;
  speedMul: number;
  puffs: Puff[];
};

const SPEED = 1.35;
const ROW_BIAS = 0.42;
const FADE_ROWS = 14;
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

type CloudScene = { X: Uint8Array; time: number; rows: number };

/** The clouds as they were when the home page was last left. */
let lastScene: (CloudScene & { leftAt: number }) | null = null;

/**
 * The home page's clouds, if the visitor left it for this page just now. The
 * window is wide because a slow page in development can take a while to start.
 */
export function cloudsJustLeft() {
  return lastScene && performance.now() - lastScene.leftAt < 1500
    ? lastScene
    : null;
}

const RISE_ROWS = 7; // how far leaving clouds float up, on average

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Draws the clouds. As `leaving` goes from 0 to 1 they float up a little and
 * evaporate: some parts lift further than others, and squares thin out in soft
 * patches, the undersides first.
 */
export function drawClouds(
  ctx: CanvasRenderingContext2D,
  { X, time, rows }: CloudScene,
  cols: number,
  leaving = 0,
) {
  // Eases off from rest, then slows for a long time
  const rise = RISE_ROWS * (1 - (1 - leaving ** 1.6) ** 2.6);
  for (let col = 0; col < cols; col++) {
    const lift = rise * (1 + noise2(X, col * 0.06 + 40.5, 3.3) * 0.9);
    for (let row = 0; row < rows; row++) {
      const from = row + lift;
      const color = sample(X, col, from, time, rows, cols);
      if (!color) continue;
      if (leaving > 0) {
        const patch = 0.5 + noise2(X, col * 0.11 + 8.2, from * 0.13) * 0.7;
        const wait = clamp01(patch * 0.45 + (1 - from / rows) * 0.55) * 0.5;
        const underside = clamp01((rows - from) / (rows * 0.2));
        ctx.globalAlpha =
          (1 - fade(clamp01((leaving - wait) / 0.5))) * underside;
      }
      paintCell(ctx, col, row, color);
    }
  }
  ctx.globalAlpha = 1;
}

export function startCloudCanvas(canvas: HTMLCanvasElement) {
  const scene: CloudScene = { X: makePerm(), time: 0, rows: 0 };
  const stop = startPixelCanvas(canvas, (ctx, { cols, rows, time }) => {
    scene.time = time;
    scene.rows = rows;
    drawClouds(ctx, scene, cols);
  });
  return () => {
    stop();
    lastScene = { ...scene, leftAt: performance.now() };
  };
}
