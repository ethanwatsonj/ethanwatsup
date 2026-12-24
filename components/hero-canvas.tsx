"use client";

import { useLayoutEffect, useRef } from "react";

/** Pixel backdrop for a page's top band. `start` draws on it and returns its cleanup. */
export function HeroCanvas({
  start,
}: {
  start: (canvas: HTMLCanvasElement) => () => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  // Runs before the browser paints, so one page's canvas can pick up from another's
  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    return start(canvas);
  }, [start]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 block h-full w-full"
      style={{
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
      }}
    />
  );
}
