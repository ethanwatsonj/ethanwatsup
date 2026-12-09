import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { archiveItems, type ArchiveItem } from "@/lib/archive-data";

function ArchiveCard({ item }: { item: ArchiveItem }) {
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
      ) : item.image ? (
        <Image
          src={item.image}
          alt=""
          fill
          className="object-cover"
          sizes="(min-width: 1000px) 920px, (min-width: 810px) 820px, 100vw"
        />
      ) : null}
    </div>
  );

  const copy = (
    <div className="flex w-full flex-col gap-2">
      <h2 className="font-sans text-2xl font-normal leading-[1.25] text-ink">
        {item.title}
      </h2>
      {item.blurb ? (
        <p className="font-sans text-lg leading-[1.6] text-ink-soft">{item.blurb}</p>
      ) : null}
    </div>
  );

  const className = "group flex w-full flex-col gap-4";

  if (item.href && item.external) {
    return (
      <a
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

  if (item.href) {
    return (
      <Link href={item.href} className={className}>
        {media}
        {copy}
      </Link>
    );
  }

  return (
    <div className={className}>
      {media}
      {copy}
    </div>
  );
}

export function ArchivePage() {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-paper">
      <div className="flex w-full max-w-page flex-col items-center">
        <SiteHeader />

        <main className="flex w-full max-w-content flex-col items-start gap-6 px-4 py-10 tablet:px-10 desktop:px-pad desktop:py-20">
          <h1 className="font-sans text-[2rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
            Archive
          </h1>

          <section className="grid w-full grid-cols-1 gap-y-6 desktop:gap-10">
            {archiveItems.map((item) => (
              <ArchiveCard key={item.title} item={item} />
            ))}
          </section>
        </main>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
