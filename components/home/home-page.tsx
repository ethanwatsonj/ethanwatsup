"use client";

import { motion } from "motion/react";
import Link from "next/link";

import { HeroCanvas } from "@/components/hero-canvas";
import { startCloudCanvas } from "@/components/home/cloud-canvas";
import { FlickerHeading } from "@/components/home/flicker-heading";
import { MemeTooltip } from "@/components/home/meme-tooltip";
import { WorkGrid } from "@/components/home/work-grid";
import { SiteFooter } from "@/components/site-footer";
import { featuredProjects, homeIntro } from "@/lib/site-data";

const tilt = {
  type: "spring" as const,
  duration: 0.4,
  bounce: 0.2,
};

const monoLink =
  "font-mono text-caption text-muted-foreground transition-colors hover:text-foreground";

export function HomePage() {
  return (
    <div className="flex min-h-full w-full scroll-mt-16 flex-col items-center bg-background">
      {/* Hero band — full-bleed canvas behind header + intro (Framer ~366px desktop) */}
      <div data-hero-band className="relative -mt-[3.9rem] w-full pt-[3.9rem]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <HeroCanvas start={startCloudCanvas} />
        </div>

        <div className="relative z-[1] flex w-full flex-col items-center px-5 tablet:px-10 desktop:px-rail">
          <div className="flex w-full max-w-study flex-col py-10 tablet:py-20">
            <section
              className="flex w-full flex-col items-start justify-center gap-8 tablet:gap-4"
              aria-label="Introduction"
            >
                <FlickerHeading
                  words={homeIntro.words}
                  className="w-full max-w-headline font-sans text-display text-foreground"
                />

                <div className="flex w-full flex-col items-start gap-4 tablet:flex-row tablet:flex-wrap tablet:items-center tablet:gap-x-10 tablet:gap-y-3">
                  {homeIntro.callouts.map((item) => {
                    const link = item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className={monoLink}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className={monoLink}>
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

      <div className="relative z-[1] flex w-full flex-col items-center px-5 tablet:px-10 desktop:px-rail">
        <div className="flex w-full max-w-study flex-col py-4 tablet:py-10 desktop:py-20">
          <WorkGrid items={featuredProjects.filter((item) => !item.hidden)} />
        </div>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
