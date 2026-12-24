/** Pixel rain for the top of the Lab page, on the same grid as the home page clouds. */

import { cloudsJustLeft, drawClouds } from "@/components/home/cloud-canvas";
import {
  makePerm,
  noise2,
  paintCell,
  soft,
  startPixelCanvas,
} from "@/components/pixel-canvas";

/** Far drops are pale, short and slow; near drops are dark, long and fast. */
type Layer = {
  perColumn: number;
  shade: number; // 0 black to 255 white
  alpha: number;
  speed: number; // rows a second
  bar: [min: number, max: number]; // solid rectangle, in rows
  trail: [min: number, max: number]; // loose pixels fading out above it
};

type Drop = {
  layer: Layer;
  col: number;
  y: number; // bottom row of the bar
  speed: number;
  bar: number;
  trail: number;
};

// Never darker than the home page clouds, whose grays run from 240 to 247
const LAYERS: Layer[] = [
  { perColumn: 0.14, shade: 247, alpha: 0.9, speed: 4.5, bar: [1, 1], trail: [0, 2] },
  { perColumn: 0.09, shade: 244, alpha: 0.9, speed: 7, bar: [2, 3], trail: [1, 3] },
  { perColumn: 0.035, shade: 240, alpha: 0.9, speed: 10, bar: [2, 4], trail: [2, 4] },
];

const CLOUD_ROWS = 3; // how far the cloud hangs down, on average; it breaks into patches
const CLOUD_REACH = 9; // the lowest row it can touch
const CLOUD_SHADE = 244;
const DROP_INSET = 1; // loose drops look bigger than packed cloud squares, so they are 6px, not 8
const GATHER_ROWS = 6; // drops reach full strength by here, clear of the header links

// Coming from the home page, its clouds rise away, this page's cloud settles in
// behind them, and only then does the rain start. In seconds.
const RISE = 2;
const SETTLE_FROM = 0.9;
const RAIN_FROM = 1.7;

const progress = (time: number, from: number, to: number) =>
  Math.max(0, Math.min(1, (time - from) / (to - from)));
const easeInOut = (t: number) => t * t * (3 - 2 * t);

const between = (min: number, max: number) => min + Math.random() * (max - min);
const wholeBetween = (min: number, max: number) =>
  Math.floor(between(min, max + 1));

function makeDrop(layer: Layer, cols: number, y: number): Drop {
  return {
    layer,
    col: Math.floor(Math.random() * cols),
    y,
    speed: layer.speed * between(0.8, 1.2),
    bar: wholeBetween(...layer.bar),
    trail: wholeBetween(...layer.trail),
  };
}

/** Spread over the page, or, for rain that is about to start, waiting above it. */
function makeDrops(cols: number, rows: number, waiting: boolean) {
  return LAYERS.flatMap((layer) =>
    Array.from({ length: Math.round(cols * layer.perColumn) }, () =>
      makeDrop(layer, cols, waiting ? between(-rows, 0) : between(0, rows)),
    ),
  );
}

export function startRainCanvas(canvas: HTMLCanvasElement) {
  const X = makePerm();
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clouds = still ? null : cloudsJustLeft();
  let drops: Drop[] = [];
  let size = "";

  return startPixelCanvas(
    canvas,
    (ctx, { cols, rows, time, delta }) => {
      if (size !== `${cols}x${rows}`) {
        size = `${cols}x${rows}`;
        drops = makeDrops(cols, rows, clouds !== null && time < RAIN_FROM);
      }
      const raining = !clouds || time >= RAIN_FROM;
      const settled = clouds ? easeInOut(progress(time, SETTLE_FROM, RISE)) : 1;

      if (clouds && time < RISE) {
        const rise = easeInOut(progress(time, 0, RISE));
        ctx.globalAlpha = 1 - easeInOut(progress(time, RISE / 2, RISE));
        const scene = { ...clouds, time: clouds.time + time };
        drawClouds(ctx, scene, cols, rise * clouds.rows);
        ctx.globalAlpha = 1;
      }

      drops.forEach((drop, index) => {
        if (raining) drop.y += drop.speed * delta;
        const { layer, col, bar, trail } = drop;
        const bottom = Math.floor(drop.y);
        const top = bottom - bar + 1;
        if (top - trail >= rows) {
          drops[index] = makeDrop(layer, cols, between(-6, 0));
          return;
        }

        // Curtains of heavier and lighter rain drift slowly across
        const curtain = noise2(X, col * 0.045 + time * 0.12, time * 0.08);
        const gather = Math.max(0, Math.min(1, bottom / GATHER_ROWS));
        const alpha =
          layer.alpha * gather * Math.max(0.2, Math.min(1, 0.65 + curtain));
        const color = (a: number) =>
          `rgba(${layer.shade}, ${layer.shade}, ${layer.shade}, ${a})`;

        paintCell(ctx, col, top, color(alpha), bar, DROP_INSET);
        for (let i = 1; i <= trail; i++) {
          const faded = alpha * (1 - i / (trail + 1)) * 0.7;
          paintCell(ctx, col, top - i, color(faded), 1, DROP_INSET);
        }
      });

      // The cloud goes over the drops, so they appear to fall out of it
      ctx.globalAlpha = settled;
      for (let row = 0; row < CLOUD_REACH; row++) {
        for (let col = 0; col < cols; col++) {
          const billow = noise2(X, col * 0.05 + time * 0.08, 4.7) * 8;
          const ragged = noise2(X, col * 0.3 + time * 0.15, row * 0.3) * 2;
          const depth = (CLOUD_ROWS + billow + ragged - row) / CLOUD_ROWS;
          if (depth <= 0) continue;
          const shade = Math.round(
            CLOUD_SHADE + 4 * (1 - Math.min(1, depth)) +
              noise2(X, col * 0.35 + time * 0.15, row * 0.35) * 3,
          );
          paintCell(ctx, col, row, `rgba(${shade}, ${shade}, ${shade}, ${soft(depth)})`);
        }
      }
      ctx.globalAlpha = 1;
    },
    { still },
  );
}
