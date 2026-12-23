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
    <div
      aria-hidden
      className="relative flex w-full justify-end overflow-hidden px-5 text-ink [content-visibility:auto] tablet:px-10"
    >
      <svg
        viewBox={`${-RADIUS - EDGE} ${-HEIGHT - EDGE} ${(RADIUS + EDGE) * 2} ${HEIGHT + EDGE}`}
        className="dome -mb-[10%] block h-auto w-full tablet:-mb-[6%] tablet:w-3/5"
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
      {/* The base is cut off at the footer, and the lines fade out on the way there */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background to-transparent" />
    </div>
  );
}
