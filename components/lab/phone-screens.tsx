import Image from "next/image";
import type { ReactNode } from "react";

import { imageSize } from "@/lib/image-size";

/*
  Phone screens on a panel, for Lab write-ups. On small screens a row scrolls
  sideways, so each phone stays large enough to read.
*/

const isVideo = (src: string) => src.endsWith(".mp4");

/** The Lab cards' edge line, following the phone's corners. */
const edge =
  "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-edge";

async function Phone({
  src,
  alt,
  className = "",
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
}) {
  // A recording's first frame is saved beside it, under the same name.
  const still = src.replace(".mp4", ".jpg");
  const size = await imageSize(still);

  return (
    <div
      className={`relative overflow-hidden bg-muted ${edge} ${className}`}
      style={{ aspectRatio: `${size.width} / ${size.height}` }}
    >
      {isVideo(src) ? (
        <video
          src={src}
          poster={still}
          aria-label={alt}
          // Runs 1px past the frame, where browsers can draw a dark line along a video's edge.
          className="absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] max-w-none object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          {...size}
          className="h-full w-full object-cover"
          sizes={sizes}
        />
      )}
    </div>
  );
}

/** One to three Screens side by side. */
export function Screens({
  bleed = false,
  children,
}: {
  /** The phones run off the bottom of the panel, for screens cropped partway down. */
  bleed?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`w-full overflow-hidden rounded-media border border-border bg-card ${
        bleed ? "[&_[data-phone]]:rounded-b-none" : ""
      }`}
    >
      <div
        className={`flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pt-6 tablet:justify-center tablet:gap-8 tablet:px-10 tablet:pt-10 desktop:gap-12 ${
          bleed ? "" : "pb-6 tablet:pb-10"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export function Screen({
  src,
  alt,
  label,
  picked = false,
}: {
  src: string;
  alt: string;
  label?: string;
  /** Darkens the label, for the option that was picked. */
  picked?: boolean;
}) {
  return (
    <figure className="flex w-[72%] shrink-0 snap-start flex-col gap-caption only:mx-auto tablet:w-full tablet:max-w-[300px] tablet:shrink">
      {label ? (
        <figcaption
          className={`text-center font-sans text-label ${picked ? "text-foreground" : "font-normal text-subtle-foreground"}`}
        >
          {label}
        </figcaption>
      ) : null}
      <div data-phone className="overflow-hidden rounded-3xl">
        <Phone
          src={src}
          alt={alt}
          className="rounded-[inherit]"
          sizes="(min-width: 810px) 300px, 65vw"
        />
      </div>
    </figure>
  );
}

/** Two drawings side by side, each with a line of text. */
export function Handoff({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full gap-10 rounded-media border border-border bg-card px-5 py-10 tablet:grid-cols-2 tablet:gap-8 tablet:px-10 tablet:py-16">
      {children}
    </div>
  );
}

export function Drawing({
  src,
  children,
}: {
  src: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex flex-col items-center gap-6">
      <Image
        src={src}
        alt=""
        width={282}
        height={345}
        className="h-auto w-[200px] tablet:w-[240px]"
        unoptimized
      />
      <figcaption className="text-center font-sans text-body text-balance text-foreground">
        {children}
      </figcaption>
    </figure>
  );
}

const heroScreens = [
  {
    src: "/lab/grabbit-mobile/library.jpg",
    alt: "Grabbit library with screenshots in two columns and project filters on top",
  },
  {
    src: "/lab/grabbit-mobile/edit-details.jpg",
    alt: "Edit details sheet with a project, a file name and a Tidy button",
  },
  {
    src: "/lab/grabbit-mobile/markup.jpg",
    alt: "A screenshot open in Grabbit with crop, spotlight, sticker and text tools",
  },
];

/**
 * Top of the Grabbit Mobile page: the app in use, then three stills of it.
 * The bunny starts below the top edge, so its ears show whole above the phone.
 */
export function GrabbitMobileHero() {
  return (
    <>
      <div className="relative flex w-full justify-center overflow-hidden rounded-media bg-backdrop-sky py-[12%] tablet:py-[6%]">
        <Image
          src="/lab/grabbit-mobile/bunny.svg"
          alt=""
          width={826}
          height={698}
          className="absolute left-1/2 top-4 h-auto w-[150%] max-w-none -translate-x-1/2 tablet:top-8 tablet:w-[88%]"
          unoptimized
        />
        <Phone
          src="/lab/grabbit-mobile/capture-to-tidy.mp4"
          alt="Taking a screenshot of a web page, saving it to Grabbit, then giving it a project and file name with Tidy"
          className="w-[64%] rounded-3xl tablet:w-[28%] desktop:rounded-4xl"
          sizes="(min-width: 1200px) 320px, (min-width: 810px) 28vw, 64vw"
        />
      </div>
      <Screens>
        {heroScreens.map((screen) => (
          <Screen key={screen.src} {...screen} />
        ))}
      </Screens>
    </>
  );
}
