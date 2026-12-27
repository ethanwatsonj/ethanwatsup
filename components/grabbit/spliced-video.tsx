"use client";

import { Fragment, useEffect, useRef } from "react";

type Pane = {
  x: number;
  width: number;
};

type SplicedCaseVideoProps = {
  src: string;
  sourceWidth: number;
  y: number;
  height: number;
  gap: number;
  panes: readonly Pane[];
  className?: string;
  rounded?: string;
};

export function SplicedCaseVideo({
  src,
  sourceWidth,
  y,
  height,
  gap,
  panes,
  className = "",
  rounded = "rounded-media",
}: SplicedCaseVideoProps) {
  const refs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    const videos = refs.current.filter(
      (video): video is HTMLVideoElement => video !== null,
    );
    const master = videos[0];
    if (!master || videos.length < 2) return;

    const syncFollowers = () => {
      for (const video of videos.slice(1)) {
        if (Math.abs(video.currentTime - master.currentTime) > 0.04) {
          video.currentTime = master.currentTime;
        }
        if (master.paused) {
          if (!video.paused) video.pause();
        } else if (video.paused) {
          void video.play();
        }
      }
    };

    master.addEventListener("timeupdate", syncFollowers);
    master.addEventListener("play", syncFollowers);
    master.addEventListener("pause", syncFollowers);
    master.addEventListener("seeked", syncFollowers);

    const interval = window.setInterval(syncFollowers, 300);
    return () => {
      window.clearInterval(interval);
      master.removeEventListener("timeupdate", syncFollowers);
      master.removeEventListener("play", syncFollowers);
      master.removeEventListener("pause", syncFollowers);
      master.removeEventListener("seeked", syncFollowers);
    };
  }, [src]);

  const totalWidth =
    panes.reduce((sum, pane) => sum + pane.width, 0) + gap * (panes.length - 1);

  return (
    <div
      className={`flex w-full overflow-hidden bg-backdrop-light ${rounded} ${className}`}
      style={{ aspectRatio: `${totalWidth} / ${height}` }}
    >
      {panes.map((pane, index) => (
        <Fragment key={pane.x}>
          {index > 0 ? (
            <div
              aria-hidden
              className="h-full shrink-0"
              style={{ width: `${(gap / totalWidth) * 100}%` }}
            />
          ) : null}
          <div
            className="relative h-full overflow-hidden"
            style={{ width: `${(pane.width / totalWidth) * 100}%` }}
          >
            <video
              ref={(node) => {
                refs.current[index] = node;
              }}
              src={src}
              className="absolute h-auto max-w-none"
              style={{
                width: `${(sourceWidth / pane.width) * 100}%`,
                left: `${(-pane.x / pane.width) * 100}%`,
                top: `${(-y / height) * 100}%`,
              }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          </div>
        </Fragment>
      ))}
    </div>
  );
}
