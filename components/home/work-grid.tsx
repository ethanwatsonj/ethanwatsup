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
            <h3 className="absolute inset-x-0 bottom-0 flex flex-wrap items-baseline gap-4 bg-[linear-gradient(to_top,rgb(38_38_38/0.84)_0%,rgb(38_38_38/0.74)_30%,rgb(38_38_38/0.42)_56%,rgb(38_38_38/0.16)_78%,rgb(38_38_38/0.04)_92%,rgb(38_38_38/0)_100%)] px-4 pb-4 pt-14 font-sans text-md leading-[1.4] tablet:px-5 tablet:pb-5 tablet:pt-16">
              <span className="font-medium text-paper">{item.title}</span>
              <span className="min-w-0 font-normal text-paper/80">{item.blurb}</span>
            </h3>
          </div>
        );

        const className = "group flex w-full flex-col";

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
            </a>
          );
        }

        return (
          <Link key={item.href} href={item.href} className={className}>
            {media}
          </Link>
        );
      })}
    </section>
  );
}
