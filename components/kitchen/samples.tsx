"use client";

import { useState, type ReactNode } from "react";

import { HeaderTrail } from "@/components/header-trail";
import { HeroCanvas } from "@/components/hero-canvas";
import { startCloudCanvas } from "@/components/home/cloud-canvas";
import { FlickerHeading } from "@/components/home/flicker-heading";
import { startRainCanvas } from "@/components/lab/rain-canvas";
import { caseStudies, homeIntro } from "@/lib/site-data";

/** A component's name and file, with the component itself under it. */
export function Sample({
  name,
  file,
  children,
}: {
  name: string;
  file: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex w-full min-w-0 flex-col gap-caption">
      <figcaption className="flex flex-wrap gap-x-3 font-mono text-caption text-foreground">
        {name}
        <span className="text-subtle-foreground">{file}</span>
      </figcaption>
      {children}
    </figure>
  );
}

const toggle =
  "cursor-pointer self-start rounded-sm bg-secondary px-4 py-2.5 font-sans text-label text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring";

/** Holds back heavy samples, such as a grid of videos, until they're asked for. */
export function Reveal({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  if (open) return children;
  return (
    <button type="button" onClick={() => setOpen(true)} className={toggle}>
      {label}
    </button>
  );
}

/** The header, switching between its two states with the typing in between. */
export function HeaderSample() {
  const [inside, setInside] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex w-full items-center rounded-sm border border-border p-5">
        <HeaderTrail trail={inside ? caseStudies[0] : null} />
      </div>
      <button
        type="button"
        onClick={() => setInside(!inside)}
        className={toggle}
      >
        {inside ? "Go back out" : "Open a page"}
      </button>
    </div>
  );
}

const canvases = { clouds: startCloudCanvas, rain: startRainCanvas };

export function CanvasSample({ kind }: { kind: keyof typeof canvases }) {
  return (
    <div className="relative h-80 w-full overflow-hidden">
      <HeroCanvas start={canvases[kind]} />
    </div>
  );
}

export function HeadlineSample() {
  return (
    <FlickerHeading
      words={homeIntro.words}
      className="w-full max-w-headline font-sans text-display text-foreground"
    />
  );
}
