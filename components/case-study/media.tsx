import Image from "next/image";

import { LoopingVideo } from "@/components/looping-video";
import { imageSize } from "@/lib/image-size";

const frame = "overflow-hidden rounded-media border border-border";

export async function CaseImage({
  src,
  phoneSrc,
  alt = "",
  borderless = false,
  narrow = false,
  wide = false,
  preload = false,
  sizes = "(min-width: 1000px) 944px, (min-width: 810px) calc(100vw - 48px), calc(100vw - 32px)",
}: {
  src: string;
  /** A taller version to show on phones, for images too detailed to shrink. */
  phoneSrc?: string;
  alt?: string;
  /** For images whose background already matches the page. */
  borderless?: boolean;
  /** Limits the image to the width of the text. */
  narrow?: boolean;
  /** Takes a whole row in a Gallery. */
  wide?: boolean;
  /** For an image at the top of the page. */
  preload?: boolean;
  sizes?: string;
}) {
  if (phoneSrc) {
    return (
      <>
        <div className="hidden w-full tablet:block">
          <CaseImage {...{ src, alt, borderless, narrow, wide, preload, sizes }} />
        </div>
        <div className="mx-auto w-full max-w-narrow tablet:hidden">
          <CaseImage
            {...{ alt, borderless, preload }}
            src={phoneSrc}
            sizes="(min-width: 512px) 480px, calc(100vw - 32px)"
          />
        </div>
      </>
    );
  }

  return (
    <div
      className={`w-full ${borderless ? "" : frame} ${narrow ? "max-w-measure" : ""} ${wide ? "col-span-full" : ""}`}
    >
      <Image
        src={src}
        alt={alt}
        {...(await imageSize(src))}
        className="h-auto w-full"
        sizes={sizes}
        preload={preload}
      />
    </div>
  );
}

export function CaseVideo({ src }: { src: string }) {
  return (
    <div className={`w-full ${frame}`}>
      <LoopingVideo src={src} className="h-auto w-full" />
    </div>
  );
}

/** A phone recording on a mint backdrop. Framed ones sit inside a wide card. */
export function PhoneVideo({
  src,
  framed = false,
}: {
  src: string;
  framed?: boolean;
}) {
  return (
    <div
      className={`w-full bg-backdrop-mint ${frame} ${
        framed
          ? "flex aspect-[1.42596] items-center justify-center py-4"
          : "mx-auto max-w-narrow"
      }`}
    >
      <LoopingVideo
        src={src}
        className={
          framed ? "h-full w-auto max-w-full" : "h-auto w-full max-w-narrow"
        }
      />
    </div>
  );
}

/** Waits for the visitor to press play. */
export async function Clip({
  src,
  poster,
  label,
  wide = false,
}: {
  src: string;
  poster: string;
  label: string;
  wide?: boolean;
}) {
  return (
    <video
      src={src}
      poster={poster}
      aria-label={label}
      {...(await imageSize(poster))}
      className={`h-auto w-full rounded-media border border-border ${wide ? "col-span-full" : ""}`}
      controls
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

/** Like Clip, but with sound. */
export async function Film({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  return (
    <video
      src={src}
      poster={poster}
      aria-label={label}
      {...(await imageSize(poster))}
      className="h-auto w-full rounded-media border border-border"
      controls
      playsInline
      preload="metadata"
    />
  );
}

export function ArrowDown({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 30 37"
      className={`h-4 w-3.5 shrink-0 fill-neutral-400 ${className}`}
    >
      <path d="M13.2 0h3.6v26.2l9.4-9.4 2.5 2.5L15 37 1.3 19.3l2.5-2.5 9.4 9.4V0Z" />
    </svg>
  );
}
