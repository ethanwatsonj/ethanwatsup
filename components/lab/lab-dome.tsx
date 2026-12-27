/*
  Kom Browser's globe loader, enlarged, redrawn with thin lines and cut above the
  equator so it rises like a horizon. The shell and
  latitudes stay still. Each meridian is the same arc from pole to equator, swept
  from the left edge to the right by the dome-turn animation in globals.css.
*/

const RADIUS = 500;
const CUT = 200; // how far above the equator the globe is cut, so its sides still curve outward
const EDGE = 2; // room for the stroke at the edges

const HALF_WIDTH = Math.round(Math.sqrt(RADIUS ** 2 - CUT ** 2)) + EDGE;
const VIEW_HEIGHT = RADIUS - CUT + EDGE;

const MERIDIANS = 24; // visible at once: one every 7.5 degrees
const LATITUDES = 11; // between the equator and the pole, also 7.5 degrees apart
const HALF_TURN_SECONDS = 30;

const shell = `M-${RADIUS} 0A${RADIUS} ${RADIUS} 0 0 1 ${RADIUS} 0Z`;

const latitudes = Array.from({ length: LATITUDES }, (_, index) => {
  const angle = ((index + 1) / (LATITUDES + 1)) * (Math.PI / 2);
  const x = (RADIUS * Math.cos(angle)).toFixed(1);
  const y = (RADIUS * Math.sin(angle)).toFixed(1);
  return `M-${x}-${y}H${x}`;
}).join("");

export function LabDome() {
  return (
    // The negative margin runs the dome down behind the footer, beside the links
    <div
      aria-hidden
      className="pointer-events-none -mb-20 flex translate-y-26 w-full justify-end px-5 text-foreground tablet:-mb-15 tablet:translate-y-0 tablet:px-10"
    >
      {/* Skipped while off screen; the aspect ratio holds its place */}
      <div
        className="w-3/4 mask-b-from-55% mask-b-to-100% [content-visibility:auto] tablet:w-[calc(100%-21.5rem)]"
        style={{ aspectRatio: `${HALF_WIDTH * 2} / ${VIEW_HEIGHT}` }}
      >
        <svg
          viewBox={`${-HALF_WIDTH} ${-RADIUS - EDGE} ${HALF_WIDTH * 2} ${VIEW_HEIGHT}`}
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
                d={`M0-${RADIUS}A${RADIUS} ${RADIUS} 0 0 1 ${RADIUS} 0`}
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
