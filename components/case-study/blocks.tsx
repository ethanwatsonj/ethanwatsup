import Image from "next/image";
import { Children, isValidElement, type ReactNode } from "react";

import {
  ArrowDown,
  CaseImage,
  CaseVideo,
  PhoneVideo,
} from "@/components/case-study/media";

/*
  The blocks a case study's MDX file can use between its paragraphs. Text can sit
  on the same line as a block's tags or on lines of its own, so blocks undo the
  reading width that paragraphs get in the page itself.
*/

const prose = "font-sans text-prose font-normal text-pretty text-prose-foreground";
const inBlock = "[&>p]:max-w-none";

const isVideo = (src: string) => src.endsWith(".mp4");
const elements = (children: ReactNode) =>
  Children.toArray(children).filter((child) => isValidElement(child));

/** Small label above a heading or paragraph. */
export function Label({
  muted = false,
  children,
}: {
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <p
      data-eyebrow
      className={`font-sans ${muted ? "text-body text-subtle-foreground" : "text-label text-foreground"}`}
    >
      {children}
    </p>
  );
}

export function Button({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="relative inline-flex shrink-0 items-center justify-center rounded-sm bg-secondary px-4 py-2.5 font-sans text-label text-secondary-foreground transition-colors hover:bg-accent pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-0.5"
    >
      {children}
    </a>
  );
}

/* ——— Facts and numbers ——— */

export function Stats({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full max-w-headline flex-col gap-6 tablet:flex-row tablet:flex-wrap tablet:gap-x-10 tablet:gap-y-4">
      {children}
    </div>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-w-[8rem] flex-col gap-1.5">
      <p className="font-sans text-stat font-normal text-foreground">{value}</p>
      <p className="font-sans text-body text-subtle-foreground">{label}</p>
    </div>
  );
}

/** Two longer stats that share the width equally. */
export function WideStats({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-6 tablet:flex-row tablet:gap-10 [&>*]:min-w-0 [&>*]:flex-1 [&>*>*:last-child]:text-muted-foreground">
      {children}
    </div>
  );
}

export function Facts({ children }: { children: ReactNode }) {
  return (
    <dl className="flex w-full max-w-headline flex-col gap-6 tablet:flex-row tablet:gap-x-10">
      {children}
    </dl>
  );
}

export function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="font-sans text-label text-foreground">{label}</dt>
      <dd className="font-sans text-body text-muted-foreground">{value}</dd>
    </div>
  );
}

/** White cards in a light grey tray. */
export function Metrics({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-2 rounded-md border border-border bg-card p-4 tablet:flex-row">
      {children}
    </div>
  );
}

export function Metric({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 rounded-md border border-border bg-background p-4">
      <div className={`${prose} ${inBlock}`}>{children}</div>
    </div>
  );
}

/* ——— Cards ——— */

const cardLayouts = {
  columns: "grid grid-cols-1 gap-4 desktop:grid-cols-3",
  pairs: "grid grid-cols-1 gap-4 tablet:grid-cols-2",
  rows: "flex flex-col gap-3",
  tight: "flex flex-col gap-2",
};

export function Cards({
  layout = "columns",
  children,
}: {
  layout?: keyof typeof cardLayouts;
  children: ReactNode;
}) {
  return <div className={`w-full ${cardLayouts[layout]}`}>{children}</div>;
}

export function Card({
  title,
  grey = false,
  children,
}: {
  title?: string;
  /** Subtle grey fill instead of white, like Grabbit's cards. */
  grey?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex w-full flex-col gap-tight rounded-sm border border-border p-4 ${
        grey ? "bg-card" : "bg-background"
      }`}
    >
      {title ? <p className="font-sans text-label text-foreground">{title}</p> : null}
      <div className={`${prose} ${inBlock}`}>{children}</div>
    </div>
  );
}

/** Colored cards in a row of three. */
export function Insights({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full grid-cols-1 gap-2 tablet:grid-cols-3">
      {children}
    </div>
  );
}

export function Insight({
  title,
  alert = false,
  children,
}: {
  title: string;
  /** Orange, for the finding that went against the design. */
  alert?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-tight rounded-sm p-4 font-sans ${
        alert ? "bg-orange-600 text-neutral-50" : "bg-backdrop-blue text-foreground"
      }`}
    >
      <p className="text-label">{title}</p>
      <div
        className={`text-prose text-pretty ${inBlock} [&>p]:text-inherit ${alert ? "" : "text-prose-foreground"}`}
      >
        {children}
      </div>
    </div>
  );
}

const quoteColors = {
  green: "bg-quote-green text-quote-green-foreground",
  teal: "bg-quote-teal text-quote-teal-foreground",
  yellow: "bg-yellow-100 text-quote-amber-foreground",
};

export function Quote({
  color,
  children,
}: {
  color: keyof typeof quoteColors;
  children: ReactNode;
}) {
  return (
    <blockquote
      className={`rounded-sm p-4 text-prose ${inBlock} [&>p]:text-inherit ${quoteColors[color]}`}
    >
      {children}
    </blockquote>
  );
}

/* ——— Images and videos next to each other ——— */

/** Two images or Options side by side on desktop. */
export function Compare({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full grid-cols-1 gap-x-6 gap-y-visual desktop:grid-cols-2">
      {children}
    </div>
  );
}

/** An image or video with a title and text under it. */
export function Option({
  src,
  title,
  muted = false,
  crop = false,
  phone = false,
  children,
}: {
  src: string;
  title: string;
  /** Greys the title, for the option that wasn't picked. */
  muted?: boolean;
  /** Trims the image to match the one beside it. */
  crop?: boolean;
  /** For phone recordings. */
  phone?: boolean;
  children: ReactNode;
}) {
  let media = <CaseImage src={src} />;
  if (phone) media = <PhoneVideo src={src} />;
  else if (isVideo(src)) media = <CaseVideo src={src} />;
  else if (crop)
    media = (
      <div className="relative aspect-[1.40471] w-full overflow-hidden rounded-media border border-border">
        <Image
          src={src}
          alt=""
          fill
          className="object-cover object-top"
          sizes="(min-width: 1000px) 550px, (min-width: 810px) calc((100vw - 48px) / 2), calc(100vw - 32px)"
        />
      </div>
    );

  return (
    <figure className="flex w-full flex-col gap-caption">
      {media}
      <figcaption className="flex flex-col gap-tight">
        <p
          className={`font-sans text-label ${muted ? "text-neutral-700" : "text-foreground"}`}
        >
          {title}
        </p>
        <div className={`${prose} ${inBlock}`}>{children}</div>
      </figcaption>
    </figure>
  );
}

/** Two Figures side by side; stacks on phones. */
export function Pair({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full items-start gap-x-6 gap-y-visual tablet:grid-cols-2">
      {children}
    </div>
  );
}

/** An image with a small caption. */
export function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="flex flex-col gap-caption">
      <CaseImage src={src} alt={alt} />
      <figcaption className="font-sans text-caption text-subtle-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

/** Images close together in two columns. A wide one takes a whole row. */
export function Gallery({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full gap-4 tablet:grid-cols-2">{children}</div>
  );
}

/** Titled videos in a grey tray. */
export function Demos({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full grid-cols-1 gap-4 rounded-sm border border-border bg-card p-4 desktop:grid-cols-3">
      {children}
    </div>
  );
}

export function Demo({ title, src }: { title: string; src: string }) {
  return (
    <figure className="flex flex-col gap-2">
      <p className="font-sans text-label text-foreground">{title}</p>
      <CaseVideo src={src} />
    </figure>
  );
}

/** Every page of a zine, from files named zine-01.png, zine-02.png and so on. */
export function Zine({ folder, pages }: { folder: string; pages: number }) {
  return (
    <div className="grid w-full grid-cols-2 gap-3 tablet:grid-cols-4 tablet:gap-4">
      {Array.from({ length: pages }, (_, index) => index + 1).map((page) => (
        <CaseImage
          key={page}
          src={`${folder}/zine-${String(page).padStart(2, "0")}.png`}
          alt={`Mini-zine, page ${page} of ${pages}`}
          sizes="(min-width: 1000px) 270px, (min-width: 810px) 25vw, 50vw"
        />
      ))}
    </div>
  );
}

/* ——— Flowcharts ——— */

/** Boxes joined by arrows, which can end in a Split into two Paths. */
export function Journey({ children }: { children: ReactNode }) {
  const items = elements(children);
  return (
    <div className="flex w-full flex-col items-center gap-2 rounded-sm border border-border bg-card p-4">
      {items.flatMap((item, index) => {
        const next = items[index + 1];
        if (!next) return [item];
        return [
          item,
          isValidElement(next) && next.type === Split ? (
            <div key="split" className="flex w-full justify-center gap-[30%]">
              <ArrowDown className="-rotate-[30deg]" />
              <ArrowDown className="rotate-[30deg]" />
            </div>
          ) : (
            <ArrowDown key={index} />
          ),
        ];
      })}
    </div>
  );
}

export function Split({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full grid-cols-1 gap-6 tablet:grid-cols-2">
      {children}
    </div>
  );
}

export function Path({ children }: { children: ReactNode }) {
  const items = elements(children);
  return (
    <div className="flex flex-col items-center gap-2">
      {items.flatMap((item, index) =>
        index < items.length - 1
          ? [item, <ArrowDown key={index} />]
          : [item],
      )}
    </div>
  );
}

/** One box. Text in *italics* turns orange instead. */
export function Moment({
  alert = false,
  children,
}: {
  /** Fills the box with orange. */
  alert?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex w-full items-center justify-center px-4 py-4 text-center font-sans text-prose [&_em]:text-callout [&_em]:not-italic ${inBlock} ${
        alert
          ? "rounded-md bg-callout text-callout-foreground"
          : "rounded-xs border border-border bg-background text-prose-foreground"
      }`}
    >
      <div className="text-balance [&>p]:text-inherit">{children}</div>
    </div>
  );
}

/** A numbered-style list of boxes with arrows between them. */
export function Steps({ children }: { children: ReactNode }) {
  const items = elements(children);
  return (
    <ol className="flex w-full max-w-headline flex-col gap-3">
      {items.map((item, index) => (
        <li key={index} className="flex flex-col items-center gap-3">
          {item}
          {index < items.length - 1 ? <ArrowDown /> : null}
        </li>
      ))}
    </ol>
  );
}

const stepBorders = {
  neutral: "border-neutral-300",
  orange: "border-orange-500",
  green: "border-green",
};

export function Step({
  title,
  color = "neutral",
  children,
}: {
  title: string;
  color?: keyof typeof stepBorders;
  children?: ReactNode;
}) {
  return (
    <div
      className={`flex w-full flex-col gap-1 rounded-md border p-4 ${stepBorders[color]}`}
    >
      <p className="font-sans text-label text-foreground">{title}</p>
      {children ? (
        <div className="font-sans text-body text-pretty text-prose-foreground [&>p]:max-w-none [&>p]:text-body">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/* ——— Personas ——— */

export function Personas({ children }: { children: ReactNode }) {
  return <div className="flex w-full flex-col gap-4">{children}</div>;
}

export function Persona({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col gap-4 rounded-md bg-muted p-4 tablet:p-6 [&>h3+p]:-mt-2">
      <h3 className="font-sans text-subheading text-foreground">{name}</h3>
      {children}
    </div>
  );
}

/** A titled list in a white card, inside a Persona. */
export function Traits({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-tight rounded-md bg-background p-4 [&>ul]:grid [&>ul]:max-w-none [&>ul]:list-none [&>ul]:gap-x-6 [&>ul]:gap-y-3 [&>ul]:pl-0 [&>ul]:text-body tablet:[&>ul]:grid-cols-3">
      <h4 className="font-sans text-label text-foreground">{title}</h4>
      {children}
    </div>
  );
}
