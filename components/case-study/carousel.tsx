"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type CarouselSlide = { src: string; alt: string; title: string };

const letter = (index: number) => String.fromCharCode(65 + index);

const frame = "overflow-hidden rounded-media border border-border";
const caption =
  "flex items-baseline gap-2 font-sans text-caption text-subtle-foreground";

/**
 * One slide open, the rest as narrow strips marked B, C and so on. They open
 * on hover, tap or keyboard focus. Where the column is too narrow for strips, the slides swipe.
 * The open slide keeps the 2:1 shape of its image, so nothing is cropped.
 */
export function CarouselView({ slides }: { slides: CarouselSlide[] }) {
  const [active, setActive] = useState(0);
  const waiting = useRef<ReturnType<typeof setTimeout>>(undefined);

  // A short wait, so passing over the strips doesn't open each one.
  const openSoon = (index: number) => {
    clearTimeout(waiting.current);
    waiting.current = setTimeout(() => setActive(index), 150);
  };
  const openNow = (index: number) => {
    clearTimeout(waiting.current);
    setActive(index);
  };

  // 40px for each closed strip, plus the 8px gap before it.
  const open = `calc(100cqw - ${(slides.length - 1) * 48}px)`;

  return (
    <div className="@container w-full">
      <figure className="hidden flex-col gap-caption @min-[720px]:flex">
        <div
          className="group/row flex gap-2"
          style={{ height: `calc(${open} / 2)` }}
        >
          {slides.map(({ src, alt, title }, index) => {
            const isOpen = index === active;
            return (
              <button
                key={src}
                type="button"
                aria-label={`${letter(index)}. ${title}`}
                aria-pressed={isOpen}
                onMouseEnter={() => openSoon(index)}
                onMouseLeave={() => clearTimeout(waiting.current)}
                onFocus={() => openNow(index)}
                onClick={() => openNow(index)}
                className={`group relative h-full shrink-0 cursor-pointer bg-card transition-[width] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none ${frame}`}
                style={{ width: isOpen ? open : 40 }}
              >
                <Image
                  src={src}
                  alt={isOpen ? alt : ""}
                  fill
                  sizes="704px"
                  className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                    isOpen ? "" : "opacity-15 grayscale group-hover:opacity-30"
                  }`}
                />
                <span
                  aria-hidden
                  className={`absolute inset-0 flex items-end justify-center pb-4 font-mono text-caption text-muted-foreground transition-opacity duration-300 group-hover:text-foreground motion-reduce:transition-none ${
                    isOpen ? "opacity-0" : ""
                  }`}
                >
                  {letter(index)}
                </span>
              </button>
            );
          })}
        </div>
        <figcaption className={caption}>
          <span className="font-mono">{letter(active)}</span>
          {slides[active].title}
        </figcaption>
      </figure>

      <div
        role="group"
        aria-label="Explorations"
        tabIndex={0}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] tablet:-mx-10 tablet:scroll-px-10 tablet:px-10 @min-[720px]:hidden [&::-webkit-scrollbar]:hidden"
      >
        {slides.map(({ src, alt, title }, index) => (
          <figure
            key={src}
            className="flex w-[88%] shrink-0 snap-start flex-col gap-caption"
          >
            <div className={frame}>
              <Image
                src={src}
                alt={alt}
                width={1600}
                height={800}
                sizes="88vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className={caption}>
              <span className="font-mono">{letter(index)}</span>
              {title}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
