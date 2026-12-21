import Image from "next/image";

import { PixelFriend } from "@/components/about/pixel-friend";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  aboutIntro,
  aboutMeta,
  contactSection,
  lifeSection,
  memeSection,
} from "@/lib/about-data";

const prose =
  "font-sans text-lg font-normal leading-[1.6] text-ink-soft";
const heading =
  "font-sans text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-ink";
const monoFeatures = {
  fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on',
} as const;

const mediaBorder =
  "overflow-hidden rounded-sm border border-neutral-200";

/** Tablet-only reflow; desktop falls back to DOM order. */
const tabletOrderClass = [
  "tablet:order-0 desktop:order-none",
  "tablet:order-1 desktop:order-none",
  "tablet:order-2 desktop:order-none",
  "tablet:order-3 desktop:order-none",
  "tablet:order-4 desktop:order-none",
] as const;

function MediaImage({
  src,
  alt = "",
  width,
  height,
  className = "",
  fill = false,
  sizes,
  objectPosition,
}: {
  src: string;
  alt?: string;
  width: number;
  height: number;
  className?: string;
  fill?: boolean;
  sizes?: string;
  objectPosition?: string;
}) {
  const sizeProps = fill
    ? { fill: true as const }
    : { width, height };
  return (
    <div className={`relative ${mediaBorder} ${className}`}>
      <Image
        src={src}
        alt={alt}
        {...sizeProps}
        className={fill ? "object-cover" : "h-full w-full object-cover"}
        sizes={
          sizes ??
          "(min-width: 1000px) 480px, (min-width: 810px) calc(100vw - 48px), calc(100vw - 32px)"
        }
        style={objectPosition ? { objectPosition } : undefined}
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

function lifeSpanClass(span: (typeof lifeSection.photos)[number]["span"]) {
  switch (span) {
    /** Framer: span 2 stretches to row height set by adjacent squares */
    case "wide":
      return "aspect-square tablet:col-span-2 tablet:aspect-auto tablet:min-h-0 tablet:self-stretch desktop:col-span-2 desktop:aspect-auto desktop:min-h-0 desktop:self-stretch";
    /** Framer: span 3 stretches beside a square on desktop; natural ratio on mobile */
    case "panorama":
      return "aspect-[1022/493] tablet:col-span-3 tablet:aspect-[3/1] desktop:col-span-3 desktop:aspect-auto desktop:min-h-0 desktop:self-stretch";
    default:
      return "aspect-square";
  }
}

export function AboutPage() {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-paper-soft">
      <SiteHeader />
      <div className="flex w-full max-w-page flex-col items-center">
        <main className="flex w-full max-w-content flex-col items-center gap-20 px-5 py-10 tablet:px-10 desktop:py-20">
          {/* Intro — portrait + story */}
          <section
            className="flex w-full flex-col items-start gap-4 desktop:flex-row desktop:items-center desktop:gap-12"
            aria-label="About"
          >
            <MediaImage
              src={aboutMeta.portrait.src}
              alt="Portrait of Ethan Watson"
              width={aboutMeta.portrait.width}
              height={aboutMeta.portrait.height}
              className="aspect-[402/612] w-full max-w-[480px] shrink-0 desktop:min-w-0 desktop:flex-1"
              sizes="(min-width: 1000px) min(480px, 33vw), calc(100vw - 32px)"
            />

            <div className="flex w-full max-w-[900px] flex-col items-start gap-2 desktop:min-w-0 desktop:flex-[2]">
              <h1 className="w-full font-sans text-[2rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
                {aboutMeta.headline}
              </h1>

              <div className="flex w-full flex-col gap-3">
                <p className={prose}>{aboutIntro[0]}</p>
                <p className={prose}>
                  {aboutIntro[1].before}
                  <em className="italic">{aboutIntro[1].italics[0]}</em>{" "}
                  <em className="italic">{aboutIntro[1].italics[1]}</em>
                  {aboutIntro[1].after}
                </p>
                <p className={prose}>
                  {aboutIntro[2].before}
                  <em className="italic">{aboutIntro[2].italic}</em>
                  {aboutIntro[2].after}
                </p>
              </div>
            </div>
          </section>

          {/* Memes */}
          <section
            id="meme"
            className="flex w-full scroll-mt-8 flex-col items-center gap-4"
          >
            <h2 className={`w-full ${heading}`}>
              {memeSection.titleParts.before}
              <strong className="font-semibold">
                {memeSection.titleParts.bold}
              </strong>
              {memeSection.titleParts.after}
            </h2>

            <div className="flex w-full flex-col gap-4 desktop:flex-row desktop:items-start">
              <div className="grid w-full min-w-0 flex-[3] grid-cols-2 gap-4 max-[480px]:grid-cols-1">
                <MediaVideo
                  src={memeSection.featuredVideo}
                  className="aspect-square w-full"
                />
                <MediaImage
                  src={memeSection.featuredImage.src}
                  alt=""
                  width={memeSection.featuredImage.width}
                  height={memeSection.featuredImage.height}
                  className="aspect-square w-full"
                  sizes="(min-width: 1000px) 360px, (min-width: 481px) 45vw, calc(100vw - 32px)"
                />
              </div>

              <div className="flex w-full gap-4 desktop:w-[120px] desktop:shrink-0 desktop:flex-col">
                {memeSection.stickers.map((sticker) => (
                  <MediaImage
                    key={sticker.name}
                    src={sticker.src}
                    alt=""
                    width={sticker.width}
                    height={sticker.height}
                    className="aspect-square min-w-0 flex-1 desktop:w-full desktop:flex-none"
                    sizes="120px"
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Life outside work */}
          <section className="flex w-full flex-col items-center gap-4">
            <div className="flex w-full flex-col gap-2">
              <h2 className={heading}>{lifeSection.title}</h2>
              <p className={prose}>{lifeSection.body}</p>
            </div>

            <div className="grid w-full grid-cols-1 gap-6 tablet:grid-cols-3 desktop:grid-cols-4">
              {lifeSection.photos.map((photo) => (
                <MediaImage
                  key={photo.src}
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  fill
                  className={`h-auto w-full ${lifeSpanClass(photo.span)} ${tabletOrderClass[photo.order.tablet]}`}
                  objectPosition={photo.objectPosition}
                  sizes="(min-width: 1000px) 220px, (min-width: 810px) 30vw, calc(100vw - 32px)"
                />
              ))}
            </div>
          </section>

          {/* Contact */}
          <section className="flex w-full flex-col items-start gap-8 rounded-sm border border-[#f4f1f0] bg-white p-6 tablet:p-6 desktop:flex-row desktop:items-center desktop:gap-16 desktop:p-10">
            <PixelFriend />
            <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
              <h2 className={`w-full ${heading}`}>{contactSection.title}</h2>
              <div className="flex w-full flex-wrap items-start gap-6">
                {contactSection.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="font-mono text-sm leading-[1.4] tracking-[0.02em] text-ink-soft transition-colors hover:text-ink"
                    style={monoFeatures}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
