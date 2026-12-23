"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import {
  labItemHasModal,
  labItemImages,
  labItems,
  type LabItem,
} from "@/lib/lab-data";

function PreviewVideo({
  src,
  fit = "cover",
}: {
  src: string;
  fit?: "cover" | "contain";
}) {
  return (
    <video
      src={src}
      className={`pointer-events-none absolute inset-0 h-full w-full ${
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

function BlockPreview({ item }: { item: LabItem }) {
  if (item.poster) {
    return (
      <Image
        src={item.poster}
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
      <div className="absolute inset-0 flex items-stretch justify-center gap-2 bg-neutral-100 p-3 tablet:gap-3 tablet:p-4">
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

  return (
    <div className="flex h-full flex-col items-start gap-2 overflow-hidden p-5">
      <p className="font-sans text-sm font-medium leading-[1.35] text-ink">
        {item.title}
      </p>
      {item.body ? (
        <p className="line-clamp-6 font-sans text-sm leading-[1.45] text-ink-muted">
          {item.body}
        </p>
      ) : null}
    </div>
  );
}

function ModalMedia({ item }: { item: LabItem }) {
  if (item.videos?.length) {
    return (
      <div className="flex flex-col gap-3">
        {item.videos.map((src) => (
          <video
            key={src}
            src={src}
            className="h-auto w-full bg-black"
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
          />
        ))}
      </div>
    );
  }

  if (item.video) {
    return (
      <video
        src={item.video}
        className="h-auto w-full bg-black"
        controls
        playsInline
        preload="metadata"
      />
    );
  }

  const images = labItemImages(item);
  if (images.length) {
    if (images.length === 1) {
      return (
        <Image
          src={images[0]}
          alt={item.imageAlt ?? item.title}
          width={item.imageWidth ?? 1024}
          height={item.imageHeight ?? 1024}
          className="h-auto w-full"
          unoptimized
        />
      );
    }

    return (
      <div className="grid grid-cols-2 gap-3 rounded-sm bg-neutral-100 p-3 tablet:gap-4 tablet:p-4">
        {images.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={item.imageAlts?.[index] ?? item.title}
            width={item.imageWidth ?? 281}
            height={item.imageHeight ?? 612}
            className="h-auto w-full"
            unoptimized
          />
        ))}
      </div>
    );
  }

  return null;
}

export function LabGrid() {
  const [openId, setOpenId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const openItem = labItems.find((item) => item.id === openId) ?? null;
  const mediaModal = Boolean(
    openItem &&
      (openItem.video ||
        openItem.videos?.length ||
        labItemImages(openItem).length),
  );

  const close = useCallback(() => {
    setOpenId(null);
    lastTriggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!openItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [openItem, close]);

  return (
    <>
      <ul className="grid w-full grid-cols-1 gap-3.5 tablet:grid-cols-2 tablet:gap-5 desktop:grid-cols-3 desktop:gap-5">
        {labItems.map((item) => {
          const hasModal = labItemHasModal(item);
          const hasMedia = Boolean(
            item.video || item.videos?.length || labItemImages(item).length,
          );
          const isInteractive = hasModal || Boolean(item.href);
          const blockClass = `relative aspect-[3/2] w-full overflow-hidden border border-neutral-200 bg-white transition-colors ${
            isInteractive ? "cursor-pointer hover:border-neutral-400" : ""
          } ${hasMedia ? "bg-neutral-100" : ""}`;

          const block = item.href ? (
            <Link href={item.href} className={`${blockClass} block`}>
              <BlockPreview item={item} />
              <span className="sr-only">{item.title}</span>
            </Link>
          ) : hasModal ? (
            <button
              type="button"
              className={blockClass}
              aria-haspopup="dialog"
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setOpenId(item.id);
              }}
            >
              <BlockPreview item={item} />
              <span className="sr-only">{item.title}</span>
            </button>
          ) : (
            <div className={blockClass}>
              <BlockPreview item={item} />
            </div>
          );

          return <li key={item.id}>{block}</li>;
        })}
      </ul>

      {openItem
        ? createPortal(
            <div
              className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/25 p-5 tablet:p-8"
              onClick={close}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className={`relative max-h-[min(90vh,840px)] w-full overflow-y-auto border border-neutral-200 bg-white ${
                  mediaModal
                    ? "max-w-[720px] p-5 tablet:p-6"
                    : "aspect-square max-w-[420px] p-8"
                }`}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  ref={closeRef}
                  type="button"
                  aria-label="Close"
                  className="absolute right-3 top-3 font-sans text-lg leading-none text-ink-muted transition-colors hover:text-ink"
                  onClick={close}
                >
                  ×
                </button>
                <div className="flex flex-col gap-3 pr-6">
                  <h2
                    id={titleId}
                    className="font-sans text-lg font-medium leading-[1.3] tracking-[-0.01em] text-ink"
                  >
                    {openItem.title}
                  </h2>
                  {openItem.body ? (
                    <p className="font-sans text-base leading-[1.55] text-ink-soft">
                      {openItem.body}
                    </p>
                  ) : null}
                  <ModalMedia item={openItem} />
                </div>
              </div>
            </div>,
            document.getElementById("overlay") ?? document.body,
          )
        : null}
    </>
  );
}
