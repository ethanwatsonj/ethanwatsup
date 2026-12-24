"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { labItemImages, type LabItem } from "@/lib/lab-data";

function DetailVideo({
  src,
  poster,
  autoPlay = true,
  controls = true,
}: {
  src: string;
  poster?: string;
  autoPlay?: boolean;
  controls?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (autoPlay) void video.play().catch(() => {});
    return () => {
      video.pause();
    };
  }, [src, autoPlay]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      className="h-auto w-full bg-neutral-100"
      autoPlay={autoPlay}
      muted
      loop
      playsInline
      controls={controls}
      preload="metadata"
    />
  );
}

/** Phone recordings stop growing at 65% of the screen height, so all of the video is in view. */
function MediaFrame({
  phoneRatio,
  className = "bg-neutral-100",
  backgroundColor,
  children,
}: {
  phoneRatio?: number;
  className?: string;
  backgroundColor?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`w-full overflow-hidden rounded-sm border border-neutral-200 ${className} ${
        phoneRatio ? "tablet:max-w-(--phone-video-width)" : ""
      }`}
      style={
        {
          backgroundColor,
          "--phone-video-width": phoneRatio
            ? `calc(65svh * ${phoneRatio})`
            : undefined,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

function DetailMedia({ item }: { item: LabItem }) {
  if (item.videos?.length) {
    return (
      <div className="flex w-full flex-col gap-4">
        {item.videos.map((src) => (
          <div
            key={src}
            className="w-full overflow-hidden rounded-sm border border-neutral-200 bg-neutral-100"
          >
            <DetailVideo src={src} controls={false} />
          </div>
        ))}
      </div>
    );
  }

  if (item.video) {
    return (
      <MediaFrame phoneRatio={item.phoneVideoRatio}>
        <DetailVideo
          src={item.video}
          poster={item.poster}
          autoPlay={item.autoPlay}
        />
      </MediaFrame>
    );
  }

  const images = labItemImages(item);
  if (!images.length) return null;

  if (images.length === 1) {
    return (
      <MediaFrame
        phoneRatio={item.phoneVideoRatio}
        className={
          item.previewFit === "contain" ? "bg-neutral-100 p-6 tablet:p-10" : ""
        }
        backgroundColor={item.previewBackground}
      >
        <Image
          src={images[0]}
          alt={item.imageAlt ?? item.title}
          width={item.imageWidth ?? 1024}
          height={item.imageHeight ?? 1024}
          className={`mx-auto h-auto w-full ${
            item.phoneVideoRatio
              ? "tablet:max-h-[calc(65svh-5rem)] tablet:object-contain"
              : ""
          }`}
          unoptimized
          priority
        />
      </MediaFrame>
    );
  }

  return (
    <div className="grid w-full grid-cols-2 gap-3 rounded-sm border border-neutral-200 bg-neutral-100 p-3 tablet:gap-4 tablet:p-6">
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={item.imageAlts?.[index] ?? item.title}
          width={item.imageWidth ?? 281}
          height={item.imageHeight ?? 612}
          className="h-auto w-full"
          unoptimized
          priority={index === 0}
        />
      ))}
    </div>
  );
}

function LinkButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="relative inline-flex items-center justify-center rounded-sm bg-paper-muted px-4 py-2.5 font-sans text-label text-ink transition-colors hover:bg-neutral-200 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-0.5"
    >
      {children}
    </a>
  );
}

export function LabItemPage({
  item,
  media,
  children,
}: {
  item: LabItem;
  /** Shown in place of the item's images or video. */
  media?: ReactNode;
  /** A longer write-up, shown under the item's text and media. */
  children?: ReactNode;
}) {
  return (
    <div className="flex w-full max-w-case flex-col items-center">
      <main className="flex w-full flex-col gap-section px-5 pb-16 pt-6 tablet:px-10 tablet:pt-8 desktop:pb-20 desktop:pt-10">
        <div className="flex w-full flex-col gap-8 tablet:gap-10">
          <div className="flex w-full flex-col items-start gap-6">
            <div className="flex w-full flex-col items-start gap-2">
              <h1 className="w-full text-start font-sans text-title text-ink">
                {item.title}
              </h1>
              {item.body ? (
                <p className="max-w-measure font-sans text-body text-pretty text-ink-soft">
                  {item.body}
                </p>
              ) : null}
            </div>
            {item.siteHref ? (
              <LinkButton href={item.siteHref}>View live site</LinkButton>
            ) : null}
            {item.repoHref ? (
              <LinkButton href={item.repoHref}>View Repo</LinkButton>
            ) : null}
          </div>
          {media ?? <DetailMedia item={item} />}
          {item.pageVideo ? (
            <MediaFrame phoneRatio={item.phoneVideoRatio}>
              <DetailVideo src={item.pageVideo} poster={item.pageVideoPoster} />
            </MediaFrame>
          ) : null}
          {item.pageImages?.map((image) => (
            <MediaFrame key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="h-auto w-full"
                unoptimized
              />
            </MediaFrame>
          ))}
        </div>
        {children}
      </main>
    </div>
  );
}
