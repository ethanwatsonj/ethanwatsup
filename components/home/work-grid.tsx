import Image from "next/image";
import Link from "next/link";

import type { WorkItem } from "@/lib/site-data";

export function WorkGrid({ items }: { items: WorkItem[] }) {
  return (
    <section
      id="work"
      className="grid w-full max-w-content grid-cols-1 gap-y-6 gap-x-10 p-4 tablet:p-10 desktop:gap-10 desktop:px-pad desktop:py-20"
    >
      {items.map((item) => {
        const media = (
          <div
            className="relative w-full overflow-hidden rounded-sm bg-neutral-300"
            style={{ aspectRatio: "1.57143 / 1" }}
          >
            {item.video ? (
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src={item.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden
              />
            ) : (
              <Image
                src={item.image}
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 1000px) 920px, (min-width: 810px) 820px, 100vw"
              />
            )}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-black/[0.04] opacity-0 transition-opacity group-hover:opacity-100"
            />
          </div>
        );

        const copy = (
          <div className="flex w-full flex-col gap-2">
            <h3 className="font-sans text-2xl font-normal leading-[1.25] text-ink">
              {item.title}
            </h3>
            <p className="font-sans text-lg leading-[1.6] text-ink-soft">
              {item.blurb}
            </p>
          </div>
        );

        const className = "group flex w-full flex-col gap-4";

        if (item.external) {
          return (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={className}
            >
              {media}
              {copy}
            </a>
          );
        }

        return (
          <Link key={item.href} href={item.href} className={className}>
            {media}
            {copy}
          </Link>
        );
      })}
    </section>
  );
}
