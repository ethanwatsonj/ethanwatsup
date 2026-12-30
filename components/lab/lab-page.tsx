"use client";

import { HeroCanvas } from "@/components/hero-canvas";
import { LabDome } from "@/components/lab/lab-dome";
import { LabGrid } from "@/components/lab/lab-grid";
import { startRainCanvas } from "@/components/lab/rain-canvas";
import { TextLink } from "@/components/text-link";
import { archiveMeta, labGridItems, labMeta } from "@/lib/lab-data";

export function LabPage() {
  return (
    <main className="flex w-full flex-col items-center">
      {/* Full-width rain behind the header and title, down to the first cards */}
      <div
        data-hero-band
        className="relative -mt-header flex w-full justify-center pt-header"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <HeroCanvas start={startRainCanvas} />
        </div>
        <div className="relative w-full max-w-case px-5 pb-9 pt-10 tablet:px-10 tablet:pb-10 tablet:pt-6 desktop:pb-20 desktop:pt-16">
          <h1 className="w-full text-start font-sans text-title text-foreground">
            {labMeta.title}
          </h1>
        </div>
      </div>
      <div className="flex w-full max-w-case flex-col items-center">
        <div className="flex w-full flex-col items-start gap-8 px-5 pb-section tablet:px-10">
          <LabGrid items={labGridItems} />
          <TextLink href={archiveMeta.href}>{archiveMeta.title}</TextLink>
        </div>
        <LabDome />
      </div>
    </main>
  );
}
