/** Pixel rain for the top of the Lab page, on the same grid as the home page clouds. */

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

const LAYERS: Layer[] = [
  { perColumn: 0.6, shade: 200, alpha: 0.5, speed: 9, bar: [1, 1], trail: [0, 2] },
  { perColumn: 0.4, shade: 165, alpha: 0.5, speed: 14, bar: [2, 4], trail: [1, 3] },
  { perColumn: 0.16, shade: 115, alpha: 0.55, speed: 20, bar: [3, 6], trail: [2, 5] },
];

const CLOUD_ROWS = 7; // how far the storm cloud hangs down, on average
const CLOUD_SHADE = 218; // light enough to read the header links on
const GATHER_ROWS = 9; // drops reach full strength by here, clear of the header links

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

function makeDrops(cols: number, rows: number) {
  return LAYERS.flatMap((layer) =>
    Array.from({ length: Math.round(cols * layer.perColumn) }, () =>
      makeDrop(layer, cols, between(0, rows)),
    ),
  );
}

export function startRainCanvas(canvas: HTMLCanvasElement) {
  const X = makePerm();
  let drops: Drop[] = [];
  let size = "";

  return startPixelCanvas(
    canvas,
    (ctx, { cols, rows, time, delta }) => {
      if (size !== `${cols}x${rows}`) {
        size = `${cols}x${rows}`;
        drops = makeDrops(cols, rows);
      }

      drops.forEach((drop, index) => {
        drop.y += drop.speed * delta;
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

        paintCell(ctx, col, top, color(alpha), bar);
        for (let i = 1; i <= trail; i++) {
          paintCell(ctx, col, top - i, color(alpha * (1 - i / (trail + 1)) * 0.7));
        }
      });

      // The cloud goes over the drops, so they appear to fall out of it
      for (let row = 0; row < CLOUD_ROWS * 2; row++) {
        for (let col = 0; col < cols; col++) {
          const billow = noise2(X, col * 0.07 + time * 0.1, 4.7) * 6;
          const ragged = noise2(X, col * 0.3 + time * 0.25, row * 0.3) * 2.5;
          const depth = (CLOUD_ROWS + billow + ragged - row) / CLOUD_ROWS;
          if (depth <= 0) continue;
          const shade = Math.round(
            CLOUD_SHADE + 24 * (1 - Math.min(1, depth)) +
              noise2(X, col * 0.35 + time * 0.3, row * 0.35) * 12,
          );
          paintCell(ctx, col, row, `rgba(${shade}, ${shade}, ${shade}, ${soft(depth)})`);
        }
      }
    },
    { still: window.matchMedia("(prefers-reduced-motion: reduce)").matches },
  );
}
