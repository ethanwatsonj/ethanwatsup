import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import type { ReactNode } from "react";

import { Button } from "@/components/case-study/blocks";
import { navLinks } from "@/components/case-study/layout";
import { StickyNav } from "@/components/case-study/sticky-nav";
import { CaseImage, CaseVideo } from "@/components/grabbit/media";
import { SplicedCaseVideo } from "@/components/grabbit/spliced-video";
import { SiteFooter } from "@/components/site-footer";
import GrabbitContent from "@/content/grabbit.mdx";
import { imageSize } from "@/lib/image-size";

/** Layout for the Grabbit page. The words and images are in content/grabbit.mdx. */

const prose = "font-sans text-prose font-normal text-pretty text-muted-foreground";
const caption = "font-mono text-caption text-subtle-foreground";
const bodyLabel = "font-sans text-body text-subtle-foreground";

function Hero({ children }: { children: ReactNode }) {
  return (
    <section className="flex w-full flex-col items-start desktop:py-10 [&>*+*]:mt-6 [&>h1+p]:mt-tight [&>p]:max-w-narrow">
      {children}
    </section>
  );
}

function Links({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-fit flex-col items-start gap-6 tablet:flex-row tablet:items-center">
      {children}
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex shrink-0 items-center justify-center font-sans text-prose text-blue-500 underline"
    >
      {children}
    </a>
  );
}

function Features({ children }: { children: ReactNode }) {
  return (
    <section className="flex w-full flex-col items-stretch gap-6 desktop:flex-row desktop:items-start">
      {children}
    </section>
  );
}

function Feature({
  title,
  src,
  children,
}: {
  title: string;
  src: string;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-1 flex-col gap-4 rounded-sm border border-border bg-card p-4">
      <div className="flex flex-col gap-2">
        <h3 className="font-sans text-subheading text-foreground">{title}</h3>
        <div className={prose}>{children}</div>
      </div>
      <CaseImage src={src} alt={title} rounded="rounded-media" />
    </article>
  );
}

/** The months, with the side menu next to them on desktop. */
function Changelog({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full items-start gap-20">
      <div className="flex min-w-0 flex-1 flex-col gap-section">{children}</div>
      <StickyNav
        items={navLinks(children)}
        label="Grabbit changelog sections"
      />
    </div>
  );
}

function Month({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="flex w-full scroll-mt-24 flex-col items-start gap-4"
    >
      <p className={caption}>{label}</p>
      <div className="flex w-full flex-col [&>*+*]:mt-4 [&>*+h2]:mt-9 tablet:[&>*+h2]:mt-14 [&>h2+p]:mt-2 [&>p]:max-w-measure">
        {children}
      </div>
    </section>
  );
}

function Framed({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <div className="flex min-h-[140px] w-full items-center justify-center overflow-hidden rounded-md border border-border bg-muted p-3">
        {children}
      </div>
      <figcaption className={bodyLabel}>{label}</figcaption>
    </figure>
  );
}

/** Shows two strips of the recording, cropped to the file name and its button. */
function After({ src }: { src: string }) {
  return (
    <Framed label="After">
      <SplicedCaseVideo
        src={src}
        sourceWidth={3164}
        y={76}
        height={417}
        gap={48}
        panes={[
          { x: 652, width: 1184 },
          { x: 2988, width: 64 },
        ]}
        rounded="rounded-md"
      />
    </Framed>
  );
}

async function Before({ src, alt }: { src: string; alt: string }) {
  return (
    <Framed label="Before">
      <Image
        src={src}
        alt={alt}
        {...(await imageSize(src))}
        className="h-auto w-full"
        sizes="(min-width: 1000px) 900px, calc(100vw - 32px)"
      />
    </Framed>
  );
}

/** Text beside a phone recording. */
function PhoneCard({ video, children }: { video: string; children: ReactNode }) {
  return (
    <div className="flex w-full flex-col items-stretch gap-4 rounded-sm border border-border bg-card p-4 tablet:flex-row tablet:items-center">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
        {children}
      </div>
      <div className="w-full tablet:w-px tablet:max-w-[280px] tablet:flex-1">
        <CaseVideo
          src={video}
          rounded="rounded-xl tablet:rounded-4xl"
          className="aspect-[230/500]"
          objectCover
        />
      </div>
    </div>
  );
}

function SideBySide({ image, video }: { image: string; video: string }) {
  return (
    <div className="grid w-full grid-cols-3 gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
      <div className="col-span-2">
        <CaseImage src={image} rounded="rounded-md" />
      </div>
      <div className="col-span-1">
        <CaseVideo src={video} rounded="rounded-md" />
      </div>
    </div>
  );
}

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="w-full font-sans text-title text-foreground">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="w-full font-sans text-heading text-foreground">{children}</h2>
  ),
  p: ({ children }) => <p className={`w-full ${prose}`}>{children}</p>,
  Hero,
  Links,
  Button,
  TextLink,
  HeroVideo: ({ src }: { src: string }) => (
    <CaseVideo src={src} rounded="rounded-sm" />
  ),
  Features,
  Feature,
  Changelog,
  Month,
  After,
  Before,
  PhoneCard,
  SideBySide,
  Video: ({ src }: { src: string }) => (
    <CaseVideo src={src} rounded="rounded-md" />
  ),
};

export function GrabbitPage() {
  return (
    <div className="-mt-header flex min-h-full w-full scroll-mt-16 flex-col items-center bg-background pt-header">
      <div className="flex w-full max-w-case flex-col items-center">
        <main className="flex w-full flex-col gap-9 px-5 pb-16 pt-10 tablet:gap-14 tablet:px-10 tablet:py-6 desktop:gap-14 desktop:pb-16 desktop:pt-6">
          <GrabbitContent components={components} />
        </main>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
