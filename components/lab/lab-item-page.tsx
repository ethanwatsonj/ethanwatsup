"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { LoopingVideo } from "@/components/looping-video";
import { TextLink } from "@/components/text-link";
import { labItemImages, type LabItem, type LabSection } from "@/lib/lab-data";

/** Plays as a silent loop. Player controls are only for longer videos, so they are off by default. */
function DetailVideo({
  src,
  poster,
  autoPlay = true,
  controls = false,
  className = controls
    ? "h-auto w-full bg-muted"
    : // Runs 1px past the frame, where browsers can draw a dark line along a video's edge.
      "-m-px h-auto w-[calc(100%+2px)] max-w-none bg-muted",
  style,
}: {
  src: string;
  poster?: string;
  autoPlay?: boolean;
  controls?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    return () => video?.pause();
  }, [src]);

  if (autoPlay) {
    return (
      <LoopingVideo
        src={src}
        poster={poster}
        className={className}
        style={style}
        controls={controls}
      />
    );
  }

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      className={className}
      style={style}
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
  maxWidth,
  className = "bg-muted",
  backgroundColor,
  children,
}: {
  phoneRatio?: number;
  maxWidth?: number;
  className?: string;
  backgroundColor?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`w-full overflow-hidden rounded-media border border-border ${className} ${
        phoneRatio ? "tablet:max-w-(--phone-video-width)" : ""
      }`}
      style={
        {
          backgroundColor,
          maxWidth,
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

/**
 * Fills the width on small screens. From tablet up it hugs the phone at 65% of the screen height.
 * With fillColumn it goes back to filling its column on desktop.
 */
function CutoutVideo({
  src,
  cutout,
  fillColumn = false,
}: {
  src: string;
  cutout: NonNullable<LabItem["videoCutout"]>;
  fillColumn?: boolean;
}) {
  const mask = `url(${cutout.mask}) center / 100% 100% no-repeat`;

  return (
    <DetailVideo
      src={src}
      className={`h-auto w-full self-start bg-muted tablet:h-[65svh] tablet:w-auto ${
        fillColumn ? "desktop:h-auto desktop:w-full" : ""
      }`}
      style={{
        aspectRatio: `${cutout.width} / ${cutout.height}`,
        mask,
        WebkitMask: mask,
      }}
    />
  );
}

/**
 * A phone screen straight on the page, with the Lab cards' edge line following its corners.
 * Fills the width on small screens. On tablets it stops at 65% of the screen height.
 * On desktop it fills its column beside the image.
 */
function PhoneVideo({
  src,
  poster,
  phone,
  controls,
}: {
  src: string;
  poster?: string;
  phone: NonNullable<LabItem["pageVideoPhone"]>;
  controls?: boolean;
}) {
  const { width, height, cornerRadius } = phone;

  return (
    <div
      className="relative w-full self-start overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-edge tablet:h-[65svh] tablet:w-auto desktop:h-auto desktop:w-full"
      style={{
        aspectRatio: `${width} / ${height}`,
        borderRadius: `${(cornerRadius / width) * 100}% / ${(cornerRadius / height) * 100}%`,
      }}
    >
      <DetailVideo
        src={src}
        poster={poster}
        controls={controls}
        // Runs 1px past the frame, where browsers can draw a dark line along a video's edge.
        className="absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] max-w-none object-cover"
      />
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
            className="w-full overflow-hidden rounded-media border border-border bg-muted"
          >
            <DetailVideo src={src} />
          </div>
        ))}
      </div>
    );
  }

  if (item.video && item.videoCutout) {
    return (
      <CutoutVideo
        src={item.video}
        cutout={item.videoCutout}
        fillColumn={Boolean(item.widgets)}
      />
    );
  }

  if (item.video) {
    return (
      <MediaFrame
        phoneRatio={item.phoneVideoRatio}
        maxWidth={item.videoMaxWidth}
      >
        <DetailVideo
          src={item.video}
          poster={item.poster}
          autoPlay={item.autoPlay}
          controls={item.videoControls}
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
        className={`${
          item.previewFit === "contain" ? "bg-muted p-6 tablet:p-10" : ""
        } ${item.pageVideoPhone ? "desktop:max-w-none" : ""}`}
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
          } ${item.pageVideoPhone ? "desktop:h-full desktop:max-h-none" : ""}`}
          unoptimized
          priority
        />
      </MediaFrame>
    );
  }

  return (
    <div className="grid w-full grid-cols-2 gap-3 rounded-media border border-border bg-muted p-3 tablet:gap-4 tablet:p-6">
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

function WidgetGrid({ widgets }: { widgets: NonNullable<LabItem["widgets"]> }) {
  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-4 rounded-media border border-border bg-card p-4 tablet:grid-cols-2 tablet:gap-5 tablet:p-5">
      {widgets.map((widget) => (
        <Image
          key={widget.src}
          src={widget.src}
          alt={widget.alt}
          width={widget.width}
          height={widget.height}
          className="h-auto w-full rounded-media shadow-[0_4px_12px_rgb(175_175_175/0.25)]"
          unoptimized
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
      className="relative inline-flex items-center justify-center rounded-sm bg-primary px-4 py-2.5 font-sans text-label text-primary-foreground transition-colors hover:bg-primary/85 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-0.5"
    >
      {children}
    </a>
  );
}

/** The item's text, with its bodyLink words as a link. */
function BodyText({ item }: { item: LabItem }) {
  const { body = "", bodyLink } = item;
  const start = bodyLink ? body.indexOf(bodyLink.text) : -1;
  if (!bodyLink || start === -1) return body;

  return (
    <>
      {body.slice(0, start)}
      <TextLink href={bodyLink.href}>{bodyLink.text}</TextLink>
      {body.slice(start + bodyLink.text.length)}
    </>
  );
}

function VideoSection({ section }: { section: LabSection }) {
  return (
    <section
      id={section.id}
      className="flex w-full scroll-mt-24 flex-col gap-8 tablet:gap-10"
    >
      <div className="flex w-full flex-col items-start gap-2">
        <h2 className="w-full font-sans text-heading text-foreground">
          {section.title}
        </h2>
        <p className="max-w-measure font-sans text-body text-pretty text-prose-foreground">
          {section.body}
        </p>
      </div>
      <MediaFrame>
        <DetailVideo
          src={section.video}
          poster={section.poster}
          autoPlay={section.autoPlay}
          controls={section.videoControls}
        />
      </MediaFrame>
    </section>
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
  const mainMedia = media ?? <DetailMedia item={item} />;

  return (
    <div className="flex w-full max-w-case flex-col items-center">
      <main className="flex w-full flex-col gap-section px-5 pb-16 pt-6 tablet:px-10 tablet:pt-8 desktop:pb-20 desktop:pt-10">
        <div className="flex w-full flex-col gap-8 tablet:gap-10">
          <div className="flex w-full flex-col items-start gap-6">
            <div className="flex w-full flex-col items-start gap-2">
              <h1 className="w-full text-start font-sans text-title text-foreground">
                {item.title}
              </h1>
              {item.body ? (
                <p
                  className="max-w-measure font-sans text-body text-pretty text-prose-foreground"
                >
                  <BodyText item={item} />
                </p>
              ) : null}
            </div>
            {item.siteHref ? (
              <LinkButton href={item.siteHref}>
                {item.siteLabel ?? "View live site"}
              </LinkButton>
            ) : null}
            {item.repoHref ? (
              <LinkButton href={item.repoHref}>View Repo</LinkButton>
            ) : null}
          </div>
          {item.pageVideo && item.pageVideoPhone ? (
            // On desktop the phone takes a third of the width, and the image card matches its height.
            <div className="flex w-full flex-col gap-8 tablet:gap-10 desktop:grid desktop:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              {mainMedia}
              <PhoneVideo
                src={item.pageVideo}
                poster={item.pageVideoPoster}
                phone={item.pageVideoPhone}
                controls={item.videoControls}
              />
            </div>
          ) : item.widgets ? (
            <div className="flex w-full flex-col gap-8 tablet:gap-10 desktop:grid desktop:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] desktop:items-start">
              {mainMedia}
              <WidgetGrid widgets={item.widgets} />
            </div>
          ) : (
            mainMedia
          )}
          {item.pageVideo && !item.pageVideoPhone ? (
            <div
              className={`w-full overflow-hidden rounded-media border border-border bg-muted ${
                item.phoneVideoRatio ? "tablet:max-w-(--phone-video-width)" : ""
              }`}
              style={
                {
                  "--phone-video-width": item.phoneVideoRatio
                    ? `calc(65svh * ${item.phoneVideoRatio})`
                    : undefined,
                } as CSSProperties
              }
            >
              <DetailVideo
                src={item.pageVideo}
                poster={item.pageVideoPoster}
                controls={item.videoControls}
              />
            </div>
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
          {item.sections ? (
            <div className="flex w-full flex-col gap-section">
              {item.sections.map((section) => (
                <VideoSection key={section.id} section={section} />
              ))}
            </div>
          ) : null}
        </div>
        {children}
      </main>
    </div>
  );
}
