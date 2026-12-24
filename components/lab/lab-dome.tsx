/*
  Kom Browser's globe loader, enlarged and redrawn with thin lines. The shell and
  latitudes stay still. Each meridian is the same arc from pole to base, swept
  from the left edge to the right by the dome-turn animation in globals.css.
*/

const RADIUS = 500;
const HEIGHT = 548; // same slightly tall proportions as Kom's dome
const EDGE = 2; // room for the stroke at the edges

const MERIDIANS = 24; // visible at once: one every 7.5 degrees
const LATITUDES = 11; // between the base and the top, also 7.5 degrees apart
const HALF_TURN_SECONDS = 30;

const shell = `M-${RADIUS} 0A${RADIUS} ${HEIGHT} 0 0 1 ${RADIUS} 0Z`;

const latitudes = Array.from({ length: LATITUDES }, (_, index) => {
  const angle = ((index + 1) / (LATITUDES + 1)) * (Math.PI / 2);
  const x = (RADIUS * Math.cos(angle)).toFixed(1);
  const y = (HEIGHT * Math.sin(angle)).toFixed(1);
  return `M-${x}-${y}H${x}`;
}).join("");

export function LabDome() {
  return (
    // The negative margin runs the dome down behind the footer, beside the links
    <div
      aria-hidden
      className="pointer-events-none -mb-44 flex w-full justify-end px-5 text-ink tablet:-mb-15 tablet:px-10"
    >
      {/* Skipped while off screen; the aspect ratio holds its place */}
      <div
        className="w-3/4 mask-b-from-55% mask-b-to-100% [content-visibility:auto] tablet:w-1/2 desktop:w-3/5"
        style={{ aspectRatio: `${(RADIUS + EDGE) * 2} / ${HEIGHT + EDGE}` }}
      >
        <svg
          viewBox={`${-RADIUS - EDGE} ${-HEIGHT - EDGE} ${(RADIUS + EDGE) * 2} ${HEIGHT + EDGE}`}
          className="dome block h-full w-full"
          fill="none"
          stroke="currentColor"
        >
          <clipPath id="lab-dome-shell">
            <path d={shell} />
          </clipPath>
          <g clipPath="url(#lab-dome-shell)">
            <path d={latitudes} />
            {Array.from({ length: MERIDIANS }, (_, index) => (
              <path
                key={index}
                className="dome-meridian"
                d={`M0-${HEIGHT}A${RADIUS} ${HEIGHT} 0 0 1 ${RADIUS} 0`}
                style={{
                  animationDuration: `${HALF_TURN_SECONDS}s`,
                  animationDelay: `${(-(index + 0.5) * HALF_TURN_SECONDS) / MERIDIANS}s`,
                }}
              />
            ))}
          </g>
          <path d={shell} />
        </svg>
      </div>
    </div>
  );
}
