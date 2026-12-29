"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";

import videoSizes from "@/lib/video-sizes.json";

const sizes: Record<string, number[] | undefined> = videoSizes;

/**
 * A silent video that plays by itself. It downloads only once it's near the
 * screen, and shows its first frame until then. That still sits beside the video
 * under the same name; scripts/video-stills.mjs makes it.
 */
export function LoopingVideo({
  src,
  poster,
  ...props
}: ComponentProps<"video"> & { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const size = sizes[src];

  useEffect(() => {
    const video = ref.current;
    if (!video || near) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "400px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [near]);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster ?? (size ? src.replace(".mp4", ".jpg") : undefined)}
      width={size?.[0]}
      height={size?.[1]}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      {...props}
    />
  );
}
