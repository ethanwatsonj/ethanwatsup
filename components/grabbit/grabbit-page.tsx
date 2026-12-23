import Image from "next/image";

import { CaseImage, CaseVideo } from "@/components/grabbit/media";
import { SplicedCaseVideo } from "@/components/grabbit/spliced-video";
import { StickyNav } from "@/components/grabbit/sticky-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  etcSection,
  featureCards,
  featureSections,
  fileSuggestionSection,
  grabbitMeta,
  iosSection,
} from "@/lib/grabbit-data";

const prose = "font-sans text-lg font-normal leading-[1.6] text-ink-soft";
const sectionHeading =
  "font-sans text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-ink";
const cardHeading =
  "font-sans text-[1.375rem] font-medium leading-[1.25] tracking-[-0.01em] text-ink";
const monthLabel =
  "font-mono text-sm leading-[1.4] tracking-[0.02em] text-ink-muted";
const monoFeatures = {
  fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on',
} as const;

export function GrabbitPage() {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-white">
      <SiteHeader />
      <div className="flex w-full max-w-case flex-col items-center">
        <main className="flex w-full flex-col gap-9 px-5 pb-16 pt-10 tablet:gap-14 tablet:px-10 tablet:py-6 desktop:gap-14 desktop:pb-16 desktop:pt-6">
          {/* Hero */}
          <section className="flex w-full flex-col items-start gap-6 p-0 desktop:py-10">
            <h1 className="w-full text-start font-sans text-[2rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
              {grabbitMeta.title}
            </h1>

            <p
              className={`${prose} w-full max-w-[480px] text-start text-ink-muted`}
            >
              {grabbitMeta.summary}
            </p>

            <div className="flex w-fit flex-col items-start gap-6 tablet:flex-row tablet:items-center">
              <a
                href={grabbitMeta.downloadHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-sm bg-ink px-4 py-3 font-sans text-base font-semibold leading-[1.25] tracking-[0.02em] text-paper-soft transition-colors hover:bg-ink-strong"
              >
                {grabbitMeta.downloadLabel}
              </a>
              <a
                href={grabbitMeta.followHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center font-sans text-lg leading-[1.6] text-blue-500 underline"
              >
                {grabbitMeta.followLabel}
              </a>
            </div>
          </section>

          <CaseVideo src={grabbitMeta.heroVideo} rounded="rounded-sm" />

          {/* Feature cards */}
          <section className="flex w-full flex-col items-stretch gap-6 desktop:flex-row desktop:items-start">
            {featureCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-1 flex-col gap-4 rounded-sm border border-neutral-200 bg-paper-soft p-4"
              >
                <div className="flex flex-col gap-2">
                  <h3 className={cardHeading}>{card.title}</h3>
                  <p className={prose}>{card.body}</p>
                </div>
                <CaseImage
                  src={card.src}
                  alt={card.title}
                  width={card.width}
                  height={card.height}
                  rounded="rounded-[12px]"
                />
              </article>
            ))}
          </section>

          <div className="flex w-full items-start gap-20">
            <div className="flex min-w-0 flex-1 flex-col gap-16 desktop:gap-20">
              {/* December 2026 */}
              <section
                id="december-2026"
                className="flex w-full scroll-mt-24 flex-col items-start gap-4"
              >
                <p className={monthLabel} style={monoFeatures}>
                  December 2026
                </p>

                <div className="flex w-full flex-col items-start gap-4">
                  <div className="flex w-full flex-col items-start gap-2">
                    <h2 className={`${sectionHeading} w-full text-start`}>
                      {fileSuggestionSection.title}
                    </h2>
                    <p
                      className={`${prose} w-full text-start text-ink-muted`}
                    >
                      {fileSuggestionSection.body}
                    </p>
                  </div>

                  <div className="grid w-full grid-cols-1 gap-4 tablet:grid-cols-2">
                    <figure className="flex min-w-0 flex-col gap-2">
                      <CaseVideo
                        src={fileSuggestionSection.after.src}
                        rounded="rounded-md"
                        className="border border-neutral-200 bg-black"
                      />
                      <div className="flex min-h-[140px] w-full items-center justify-center overflow-hidden rounded-md border border-neutral-200 bg-[#f5f5f5] p-3">
                        <SplicedCaseVideo
                          src={fileSuggestionSection.after.src}
                          sourceWidth={fileSuggestionSection.after.topCrop.sourceWidth}
                          y={fileSuggestionSection.after.topCrop.y}
                          height={fileSuggestionSection.after.topCrop.height}
                          gap={fileSuggestionSection.after.topCrop.gap}
                          panes={fileSuggestionSection.after.topCrop.panes}
                          rounded="rounded-md"
                        />
                      </div>
                      <figcaption className={monthLabel} style={monoFeatures}>
                        {fileSuggestionSection.after.label}
                      </figcaption>
                    </figure>

                    <figure className="flex min-w-0 flex-col gap-2">
                      <div className="flex min-h-[140px] flex-1 items-center justify-center overflow-hidden rounded-md border border-neutral-200 bg-[#f5f5f5] p-3">
                        <Image
                          src={fileSuggestionSection.before.src}
                          alt={fileSuggestionSection.before.alt}
                          width={fileSuggestionSection.before.width}
                          height={fileSuggestionSection.before.height}
                          className="h-auto w-full"
                          sizes="(min-width: 810px) 50vw, calc(100vw - 32px)"
                        />
                      </div>
                      <figcaption className={monthLabel} style={monoFeatures}>
                        {fileSuggestionSection.before.label}
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </section>

              {/* October 2026 */}
              <section
                id="october-2026"
                className="flex w-full scroll-mt-24 flex-col items-start gap-4"
              >
                <p className={monthLabel} style={monoFeatures}>
                  October 2026
                </p>

                {/* iOS */}
                <div className="flex w-full flex-row items-center gap-4 rounded-sm border border-neutral-200 bg-paper-soft p-6">
                  <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
                    <h2 className={`${sectionHeading} w-full text-start`}>
                      {iosSection.title}
                    </h2>
                    <p className={`${prose} w-full text-start`}>
                      {iosSection.body}
                    </p>
                  </div>
                  <div className="w-px max-w-[280px] flex-1">
                    <CaseVideo
                      src={iosSection.video}
                      rounded="rounded-[32px]"
                      className="aspect-[230/500]"
                      objectCover
                    />
                  </div>
                </div>
              </section>

              {/* Summer 2026 */}
              <section
                id="summer-2026"
                className="flex w-full scroll-mt-24 flex-col items-start gap-4"
              >
                <p className={monthLabel} style={monoFeatures}>
                  Summer 2026
                </p>

                <div className="flex w-full flex-col gap-9 tablet:gap-14">
                  {/* Feature demos */}
                  {featureSections.map((section) => (
                    <div
                      key={section.title}
                      className="flex w-full flex-col items-start gap-4"
                    >
                      <div className="flex w-full flex-col items-start gap-2">
                        <h2 className={`${sectionHeading} w-full text-start`}>
                          {section.title}
                        </h2>
                        {section.body ? (
                          <p
                            className={`${prose} w-full text-start text-ink-muted`}
                          >
                            {section.body}
                          </p>
                        ) : null}
                      </div>
                      <CaseVideo src={section.media.src} rounded="rounded-md" />
                    </div>
                  ))}

                  {/* Etc */}
                  <div className="flex w-full flex-col items-start gap-4">
                    <h2 className={`${sectionHeading} w-full text-start`}>
                      {etcSection.title}
                    </h2>
                    <div className="grid w-full grid-cols-3 gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
                      <div className="col-span-2">
                        <CaseImage
                          src={etcSection.image.src}
                          alt=""
                          width={etcSection.image.width}
                          height={etcSection.image.height}
                          rounded="rounded-md"
                        />
                      </div>
                      <div className="col-span-1">
                        <CaseVideo
                          src={etcSection.video}
                          rounded="rounded-md"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <StickyNav />
          </div>
        </main>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
