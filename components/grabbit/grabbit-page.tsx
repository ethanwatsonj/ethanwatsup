import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import type { ReactNode } from "react";

import { Button } from "@/components/case-study/blocks";
import { navLinks } from "@/components/case-study/layout";
import { StickyNav } from "@/components/case-study/sticky-nav";
import { CaseImage, CaseVideo } from "@/components/grabbit/media";
import { SiteFooter } from "@/components/site-footer";
import { TextLink } from "@/components/text-link";
import GrabbitContent from "@/content/grabbit.mdx";
import { imageSize } from "@/lib/image-size";

/** Layout for the Grabbit page. The words and images are in content/grabbit.mdx. */

const prose = "font-sans text-body font-normal text-pretty text-prose-foreground";
const caption = "font-mono text-caption text-subtle-foreground";
const bodyLabel = "font-sans text-body text-subtle-foreground";

/** The credits go in role, above the title like the other case studies. */
function Hero({ role, children }: { role: string; children: ReactNode }) {
  return (
    <section className="flex w-full flex-col items-start desktop:py-10 [&>*+*]:mt-6 [&>*+h1]:mt-4 [&>h1+p]:mt-tight [&>p]:max-w-measure">
      <p className="font-mono text-caption text-muted-foreground">{role}</p>
      {children}
    </section>
  );
}

/** Why Grabbit exists, between the video and the features. */
function Context({ children }: { children: ReactNode }) {
  return (
    <section className="flex w-full flex-col gap-tight [&>p]:max-w-measure">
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

function Features({ children }: { children: ReactNode }) {
  return (
    <section className="flex w-full flex-col items-stretch gap-6 xl:flex-row xl:items-start">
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
        <h3 className="font-sans text-body leading-snug font-medium text-foreground">{title}</h3>
        <div className={prose}>{children}</div>
      </div>
      <CaseImage src={src} alt={title} />
    </article>
  );
}

/** The months, which make the side menu on desktop. */
function Changelog({ children }: { children: ReactNode }) {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-section">{children}</div>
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

/** One card holding a Before and an After, each with its label above. */
function BeforeAfter({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-6 rounded-media border border-border bg-card p-3">
      {children}
    </div>
  );
}

/** A tall recording with a thin border, no wider than the app shows it. */
function BorderedVideo({ src }: { src: string }) {
  return <CaseVideo src={src} className="max-w-measure border border-border" />;
}

function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <figcaption className={bodyLabel}>{label}</figcaption>
      {children}
    </figure>
  );
}

function After({ src }: { src: string }) {
  return (
    <Labeled label="After">
      <CaseVideo src={src} />
    </Labeled>
  );
}

async function Before({ src, alt }: { src: string; alt: string }) {
  return (
    <Labeled label="Before">
      <Image
        src={src}
        alt={alt}
        {...(await imageSize(src))}
        className="h-auto w-full rounded-media"
        sizes="(min-width: 1000px) 944px, calc(100vw - 32px)"
      />
    </Labeled>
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

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="w-full font-sans text-title text-foreground">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="w-full font-sans text-heading text-foreground">{children}</h2>
  ),
  p: ({ children }) => <p className={`w-full ${prose}`}>{children}</p>,
  Hero,
  Context,
  Links,
  Button,
  TextLink,
  HeroVideo: ({ src }: { src: string }) => <CaseVideo src={src} />,
  Features,
  Feature,
  Changelog,
  Month,
  BeforeAfter,
  BorderedVideo,
  After,
  Before,
  PhoneCard,
  Video: ({ src }: { src: string }) => <CaseVideo src={src} />,
};

export function GrabbitPage() {
  return (
    <div className="-mt-header flex min-h-full w-full scroll-mt-16 flex-col items-center bg-background pt-header">
      <div className="flex w-full flex-col items-center px-5 tablet:px-10 desktop:px-rail">
        <main className="flex w-full max-w-study flex-col gap-9 pb-16 pt-10 tablet:gap-14 tablet:py-6 desktop:pb-16">
          <GrabbitContent components={components} />
        </main>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
