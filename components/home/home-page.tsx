"use client";

import { motion } from "motion/react";
import Link from "next/link";

import { FlickerHeading } from "@/components/home/flicker-heading";
import { HeroCanvas } from "@/components/home/hero-canvas";
import { MemeTooltip } from "@/components/home/meme-tooltip";
import { WorkGrid } from "@/components/home/work-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { featuredProjects, homeIntro } from "@/lib/site-data";

const tilt = {
  type: "spring" as const,
  duration: 0.4,
  bounce: 0.2,
};

const monoLink =
  "font-mono text-sm leading-[1.4] tracking-[0.02em] text-ink-soft transition-colors hover:text-ink";

export function HomePage() {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-paper">
      {/* Hero band — full-bleed canvas behind header + intro (Framer ~366px desktop) */}
      <div data-hero-band className="relative w-full">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <HeroCanvas />
        </div>

        <div className="relative z-[1] flex w-full flex-col items-center">
          <SiteHeader />

          <div className="flex w-full max-w-content flex-col px-5 py-10 tablet:px-10 tablet:py-20">
            <section
              className="flex w-full flex-col items-start justify-center gap-8 tablet:gap-4"
              aria-label="Introduction"
            >
                <FlickerHeading
                  words={homeIntro.words}
                  className="w-full max-w-measure font-sans text-[2.25rem] font-medium leading-[1.2] tracking-[-0.02em] text-ink"
                />

                <div className="flex w-full flex-col items-start gap-4 tablet:flex-row tablet:flex-wrap tablet:items-center tablet:gap-x-10 tablet:gap-y-3">
                  {homeIntro.callouts.map((item) => {
                    const features = {
                      fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on',
                    };

                    const link = item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className={monoLink}
                        style={features}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className={monoLink} style={features}>
                        {item.label}
                      </Link>
                    );

                    if (item.meme) {
                      return (
                        <MemeTooltip key={item.label}>
                          <motion.span
                            className="inline-block origin-center leading-none will-change-transform"
                            whileHover={{ rotate: -2 }}
                            transition={tilt}
                          >
                            {link}
                          </motion.span>
                        </MemeTooltip>
                      );
                    }

                    return (
                      <motion.span
                        key={item.label}
                        className="inline-block origin-center leading-none will-change-transform"
                        whileHover={{ rotate: -2 }}
                        transition={tilt}
                      >
                        {link}
                      </motion.span>
                    );
                  })}
                </div>
              </section>
          </div>
        </div>
      </div>

      <div className="relative z-[1] flex w-full max-w-content flex-col px-5 py-4 tablet:px-10 tablet:py-10 desktop:py-20">
        <WorkGrid items={featuredProjects.filter((item) => !item.hidden)} />
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
