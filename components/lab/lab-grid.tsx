"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import {
  labItemHref,
  labItemImages,
  labItems,
  type LabItem,
} from "@/lib/lab-data";

function PreviewVideo({
  src,
  fit = "cover",
  bleed = false,
}: {
  src: string;
  fit?: "cover" | "contain";
  /** Runs 1px past the card, where browsers can draw a dark line along a video's edge. */
  bleed?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    void video.play().catch(() => {});
    return () => {
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      className={`pointer-events-none absolute ${
        bleed
          ? "-inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] max-w-none"
          : "inset-0 h-full w-full"
      } ${
        fit === "contain" ? "object-contain p-3 tablet:p-4" : "object-cover"
      }`}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    />
  );
}

function TextPreview({ title, body }: { title: string; body?: string }) {
  return (
    <div className="flex h-full flex-col items-start gap-2 overflow-hidden p-5">
      <p
        className={`font-sans text-ink ${
          body ? "text-sm font-medium leading-[1.35]" : "text-subheading"
        }`}
      >
        {title}
      </p>
      {body ? (
        <p className="line-clamp-6 font-sans text-sm leading-[1.45] text-ink-muted">
          {body}
        </p>
      ) : null}
    </div>
  );
}

function BlockPreview({ item }: { item: LabItem }) {
  if (item.card === "text") return <TextPreview title={item.title} />;

  const still = item.cardImage ?? item.poster;
  if (still) {
    return (
      <Image
        src={still}
        alt=""
        fill
        className="object-cover"
        sizes="(min-width: 1000px) 360px, (min-width: 810px) 45vw, calc(100vw - 40px)"
        unoptimized
      />
    );
  }

  if (item.videos?.[0]) {
    return <PreviewVideo src={item.videos[0]} fit={item.previewFit} />;
  }

  if (item.cardVideo) return <PreviewVideo src={item.cardVideo} bleed />;

  if (item.video) {
    return <PreviewVideo src={item.video} fit={item.previewFit} />;
  }

  const images = labItemImages(item);
  if (images.length === 1 && item.previewFit !== "contain") {
    return (
      <Image
        src={images[0]}
        alt=""
        fill
        className="object-cover"
        sizes="(min-width: 1000px) 360px, (min-width: 810px) 45vw, calc(100vw - 40px)"
        unoptimized
      />
    );
  }

  if (images.length) {
    return (
      <div
        className="absolute inset-0 flex items-stretch justify-center gap-2 bg-neutral-100 p-3 tablet:gap-3 tablet:p-4"
        style={{ backgroundColor: item.previewBackground }}
      >
        {images.map((src) => (
          <div key={src} className="relative h-full min-w-0 flex-1">
            <Image
              src={src}
              alt=""
              fill
              className="object-contain"
              sizes="(min-width: 1000px) 180px, (min-width: 810px) 22vw, 45vw"
              unoptimized
            />
          </div>
        ))}
      </div>
    );
  }

  return <TextPreview title={item.title} body={item.body} />;
}

export function LabGrid() {
  return (
    <ul className="grid w-full grid-cols-1 gap-2 tablet:grid-cols-2 desktop:grid-cols-3">
      {labItems.map((item) => {
        const hasMedia =
          item.card !== "text" &&
          Boolean(
            item.video || item.videos?.length || labItemImages(item).length,
          );
        const blockClass = `group relative aspect-[3/2] w-full overflow-hidden rounded-xs bg-white cursor-pointer after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-edge ${
          hasMedia ? "bg-neutral-100" : ""
        }`;

        return (
          <li key={item.id}>
            <Link
              href={labItemHref(item)}
              className={`${blockClass} block`}
              style={{ backgroundColor: item.previewBackground }}
            >
              <BlockPreview item={item} />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-black/[0.04] opacity-0 transition-opacity group-hover:opacity-100"
              />
              {hasMedia ? (
                <span className="sr-only">{item.title}</span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
