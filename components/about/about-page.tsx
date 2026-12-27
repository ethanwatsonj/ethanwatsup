import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import type { ReactNode } from "react";

import { PixelFriend } from "@/components/about/pixel-friend";
import { SiteFooter } from "@/components/site-footer";
import AboutContent from "@/content/about.mdx";

/** Layout for the About page. The words and images are in content/about.mdx. */

const heading = "w-full font-sans text-heading text-foreground";

const mediaBorder =
  "overflow-hidden rounded-sm border border-border";

function MediaImage({
  src,
  alt = "",
  className,
  sizes,
  focus,
}: {
  src: string;
  alt?: string;
  className: string;
  sizes: string;
  focus?: string;
}) {
  return (
    <div className={`relative ${mediaBorder} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes={sizes}
        style={focus ? { objectPosition: focus } : undefined}
      />
    </div>
  );
}

/** Source MP4 is 598×598 with a black top row and gray left column. */
const FEATURED_VIDEO_CROP_PX = 2;
const FEATURED_VIDEO_SRC_PX = 598;
const featuredVideoVisiblePx = FEATURED_VIDEO_SRC_PX - FEATURED_VIDEO_CROP_PX;
const featuredVideoScale = FEATURED_VIDEO_SRC_PX / featuredVideoVisiblePx;
const featuredVideoOffset =
  (FEATURED_VIDEO_CROP_PX / featuredVideoVisiblePx) * 100;

function MediaVideo({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  return (
    <div className={`relative ${mediaBorder} ${className}`}>
      <video
        src={src}
        className="absolute object-cover"
        style={{
          width: `${featuredVideoScale * 100}%`,
          height: `${featuredVideoScale * 100}%`,
          left: `-${featuredVideoOffset}%`,
          top: `-${featuredVideoOffset}%`,
        }}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}

function Intro({
  image,
  alt,
  children,
}: {
  image: string;
  alt: string;
  children: ReactNode;
}) {
  return (
    <section
      className="flex w-full flex-col items-start gap-4 desktop:flex-row desktop:items-center desktop:gap-12"
      aria-label="About"
    >
      <MediaImage
        src={image}
        alt={alt}
        className="aspect-[402/612] w-full max-w-narrow shrink-0 desktop:min-w-0 desktop:flex-1"
        sizes="(min-width: 1000px) min(480px, 33vw), calc(100vw - 32px)"
      />
      <div className="flex w-full max-w-headline flex-col items-start gap-3 desktop:min-w-0 desktop:flex-[2] [&>h1]:-mb-1">
        {children}
      </div>
    </section>
  );
}

function Section({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="flex w-full scroll-mt-8 flex-col gap-4 [&>h2+p]:-mt-2"
    >
      {children}
    </section>
  );
}

function Memes({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-4 desktop:flex-row desktop:items-start">
      {children}
    </div>
  );
}

function LargeMemes({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full min-w-0 flex-[3] grid-cols-2 gap-4 max-[480px]:grid-cols-1">
      {children}
    </div>
  );
}

function Stickers({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full gap-4 desktop:w-[120px] desktop:shrink-0 desktop:flex-col">
      {children}
    </div>
  );
}

/** On tablets the 3rd and 5th photos move below the 4th, so each row fills. */
function Photos({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full grid-cols-1 gap-6 tablet:grid-cols-3 desktop:grid-cols-4 tablet:max-desktop:[&>*:nth-child(3)]:order-1 tablet:max-desktop:[&>*:nth-child(5)]:order-1">
      {children}
    </div>
  );
}

const photoShapes = {
  square: "aspect-square",
  /** Spans 2 columns and stretches to the height of the squares beside it. */
  wide: "aspect-square tablet:col-span-2 tablet:aspect-auto tablet:min-h-0 tablet:self-stretch desktop:col-span-2 desktop:aspect-auto desktop:min-h-0 desktop:self-stretch",
  /** Spans 3 columns; natural ratio on phones. */
  panorama:
    "aspect-[1022/493] tablet:col-span-3 tablet:aspect-[3/1] desktop:col-span-3 desktop:aspect-auto desktop:min-h-0 desktop:self-stretch",
};

function Photo({
  src,
  alt,
  shape = "square",
  focus,
}: {
  src: string;
  alt?: string;
  shape?: keyof typeof photoShapes;
  /** The part of the image to keep when it's cropped, such as "40% 55%". */
  focus?: string;
}) {
  return (
    <MediaImage
      src={src}
      alt={alt}
      className={`h-auto w-full ${photoShapes[shape]}`}
      focus={focus}
      sizes="(min-width: 1000px) 220px, (min-width: 810px) 30vw, calc(100vw - 32px)"
    />
  );
}

function Contact({ children }: { children: ReactNode }) {
  return (
    <section className="flex w-full flex-col items-start gap-8 rounded-sm border border-border bg-background p-6 tablet:p-6 desktop:flex-row desktop:items-center desktop:gap-16 desktop:p-10">
      <PixelFriend />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
        {children}
      </div>
    </section>
  );
}

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="w-full font-sans text-title text-foreground">{children}</h1>
  ),
  h2: ({ children }) => <h2 className={heading}>{children}</h2>,
  p: ({ children }) => (
    <p className="font-sans text-prose font-normal text-muted-foreground">{children}</p>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
  /** Bold keeps its asterisks on show, like a chat message: I *will* */
  strong: ({ children }) => (
    <>
      *<strong className="font-semibold">{children}</strong>*
    </>
  ),
  ul: ({ children }) => (
    <div className="flex w-full flex-wrap items-start gap-6">{children}</div>
  ),
  li: ({ children }) => <>{children}</>,
  a: ({ href, children }) => (
    <a
      href={href}
      {...(href?.startsWith("http")
        ? { target: "_blank", rel: "noreferrer" }
        : {})}
      className="font-mono text-caption text-muted-foreground transition-colors hover:text-foreground"
    >
      {children}
    </a>
  ),
  Intro,
  Section,
  Memes,
  LargeMemes,
  Stickers,
  Meme: ({ src, alt }: { src: string; alt?: string }) => (
    <MediaImage
      src={src}
      alt={alt}
      className="aspect-square w-full"
      sizes="(min-width: 1000px) 360px, (min-width: 481px) 45vw, calc(100vw - 32px)"
    />
  ),
  MemeVideo: ({ src }: { src: string }) => (
    <MediaVideo src={src} className="aspect-square w-full" />
  ),
  Sticker: ({ src, alt }: { src: string; alt?: string }) => (
    <MediaImage
      src={src}
      alt={alt}
      className="aspect-square min-w-0 flex-1 desktop:w-full desktop:flex-none"
      sizes="120px"
    />
  ),
  Photos,
  Photo,
  Contact,
};

export function AboutPage() {
  return (
    <div className="-mt-header flex min-h-full w-full scroll-mt-16 flex-col items-center bg-background pt-header">
      <div className="flex w-full max-w-page flex-col items-center">
        <main className="flex w-full max-w-content flex-col items-center gap-20 px-5 py-10 tablet:px-10 desktop:py-20">
          <AboutContent components={components} />
        </main>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
