"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { labItemImages, type LabItem } from "@/lib/lab-data";

function DetailVideo({
  src,
  controls = true,
}: {
  src: string;
  controls?: boolean;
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
      className="h-auto w-full bg-neutral-100"
      autoPlay
      muted
      loop
      playsInline
      controls={controls}
      preload="metadata"
    />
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
      <div className="w-full overflow-hidden rounded-sm border border-neutral-200 bg-neutral-100">
        <DetailVideo src={item.video} />
      </div>
    );
  }

  const images = labItemImages(item);
  if (!images.length) return null;

  if (images.length === 1) {
    return (
      <div
        className={`w-full overflow-hidden rounded-sm border border-neutral-200 ${
          item.previewFit === "contain" ? "bg-neutral-100 p-6 tablet:p-10" : ""
        }`}
      >
        <Image
          src={images[0]}
          alt={item.imageAlt ?? item.title}
          width={item.imageWidth ?? 1024}
          height={item.imageHeight ?? 1024}
          className="mx-auto h-auto w-full"
          unoptimized
          priority
        />
      </div>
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

export function LabItemPage({ item }: { item: LabItem }) {
  return (
    <div className="flex w-full max-w-case flex-col items-center">
      <main className="flex w-full flex-col gap-8 px-5 pb-16 pt-6 tablet:gap-10 tablet:px-10 tablet:pt-8 desktop:pb-20 desktop:pt-10">
        <Link
          href={`/lab#${item.id}`}
          className="self-start font-mono text-sm leading-[1.4] text-ink-soft transition-colors hover:text-ink"
          style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on' }}
        >
          ← back to lab
        </Link>
        <DetailMedia item={item} />
        <div className="flex w-full max-w-[315px] flex-col items-start gap-2">
          <h1 className="font-sans text-base font-semibold leading-[1.45] tracking-[0.01em] text-ink">
            {item.title}
          </h1>
          {item.body ? (
            <p className="font-sans text-base leading-[1.45] text-ink-soft">
              {item.body}
            </p>
          ) : null}
        </div>
      </main>
    </div>
  );
}
