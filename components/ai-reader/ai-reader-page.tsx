import type { ReactNode } from "react";
import Image from "next/image";

import { StickyNav } from "@/components/ai-reader/sticky-nav";
import { CaseImage, CaseVideo } from "@/components/assignment-manager/media";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  aiReaderMeta,
  authoredCompare,
  heroStats,
  impactMetrics,
  placementConcepts,
  quote,
  reflection,
} from "@/lib/ai-reader-data";

/** Framer case-study measure is 810px; token measure is 820 — match Framer. */
const measure = "w-full max-w-[810px]";
const prose = "font-sans text-lg font-normal leading-[1.6] text-ink-soft";
const heading =
  "font-sans text-2xl font-normal leading-[1.25] tracking-[-0.01em] text-ink";
const label =
  "font-sans text-base font-semibold leading-[1.25] tracking-[0.02em]";
const monoFeatures = {
  fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on',
} as const;

function SectionBlock({
  title,
  children,
  wideTitle = false,
  titleNode,
}: {
  title?: string;
  children?: ReactNode;
  wideTitle?: boolean;
  titleNode?: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col items-stretch gap-3">
      {titleNode ? (
        titleNode
      ) : title ? (
        <h2 className={`${heading} ${wideTitle ? "w-full" : measure}`}>
          {title}
        </h2>
      ) : null}
      {children}
    </div>
  );
}

function AuthoredCompare() {
  return (
    <div className="grid w-full grid-cols-1 items-start gap-6 desktop:grid-cols-2 desktop:gap-6">
      {authoredCompare.map((item) => {
        const emphasis = "bodyEmphasis" in item ? item.bodyEmphasis : null;
        const [before, after] = emphasis
          ? item.body.split(emphasis)
          : [item.body, ""];

        return (
          <figure key={item.title} className="flex w-full flex-col gap-4">
            {/* Framer equalizes both frames to ~1.40471 with object-fit:cover; object-position:center top */}
            <div className="relative aspect-[1.40471] w-full overflow-hidden rounded-sm border border-neutral-200">
              <Image
                src={item.src}
                alt=""
                fill
                className="object-cover object-top"
                sizes="(min-width: 1000px) 550px, (min-width: 810px) calc((100vw - 48px) / 2), calc(100vw - 32px)"
              />
            </div>
            <figcaption className="flex flex-col gap-2">
              <p
                className={`${label} ${item.titleMuted ? "text-neutral-700" : "text-ink"}`}
              >
                {item.title}
              </p>
              <p className={prose}>
                {emphasis ? (
                  <>
                    {before}
                    <strong className="font-semibold text-ink-soft">
                      {emphasis}
                    </strong>
                    {after}
                  </>
                ) : (
                  item.body
                )}
              </p>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export function AiReaderPage() {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-paper-soft">
      <div className="flex w-full max-w-page flex-col items-center">
        <SiteHeader />

        <main className="flex w-full flex-col gap-10 px-4 pb-16 pt-10 tablet:px-6 tablet:pt-12 desktop:gap-10 desktop:px-pad desktop:pb-16 desktop:pt-16">
          {/* Overview — Framer: row with copy/stats + quote card on desktop */}
          <section
            id="overview"
            className="flex w-full scroll-mt-24 flex-col items-stretch gap-6 desktop:flex-row desktop:items-start desktop:justify-between desktop:gap-12"
          >
            <div className="flex min-w-0 w-full flex-1 flex-col items-start gap-6 desktop:max-w-[810px] desktop:pr-6">
              <div className="flex w-full flex-col items-start gap-3">
                <div className="flex items-start gap-3">
                  <Image
                    src={aiReaderMeta.logo}
                    alt=""
                    width={24}
                    height={24}
                    className="mt-0.5 size-6 shrink-0"
                  />
                  <p
                    className="font-sans text-base leading-[1.5] tracking-[0.02em] text-ink-soft"
                    style={monoFeatures}
                  >
                    {aiReaderMeta.role}
                  </p>
                </div>

                <h1 className="font-sans text-[2rem] font-normal leading-[1.15] tracking-[-0.02em] text-ink">
                  {aiReaderMeta.title}
                </h1>

                <p className={prose}>
                  {aiReaderMeta.summaryBefore}{" "}
                  <strong className="font-semibold text-ink-soft">
                    {aiReaderMeta.summaryEmphasis}
                  </strong>{" "}
                  {aiReaderMeta.summaryAfter}
                </p>
              </div>

              <div className="flex w-full flex-col gap-6 tablet:flex-row tablet:gap-10">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex min-w-0 flex-1 flex-col gap-1.5"
                  >
                    <p
                      className="font-sans text-2xl font-normal leading-[1.15] tracking-[-0.015em] text-ink"
                      style={monoFeatures}
                    >
                      {stat.value}
                    </p>
                    <p
                      className="font-sans text-base leading-[1.5] tracking-[0.02em] text-ink-soft"
                      style={monoFeatures}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <figure className="flex w-full max-w-none flex-row items-start gap-3 rounded-sm border border-neutral-200 bg-white p-4 desktop:max-w-[360px] desktop:flex-1 desktop:flex-col desktop:gap-3">
              <Image
                src={quote.avatar}
                alt=""
                width={56}
                height={56}
                className="size-14 shrink-0 rounded object-cover"
              />
              <figcaption className="flex min-w-0 flex-col gap-2">
                <p className={`${label} text-ink`}>{quote.name}</p>
                {quote.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.before}
                    className="font-sans text-base font-normal leading-[1.5] tracking-[0.02em] text-ink-soft"
                    style={monoFeatures}
                  >
                    {paragraph.before}
                    {paragraph.emphasis ? (
                      <em className="italic">{paragraph.emphasis}</em>
                    ) : null}
                    {paragraph.after}
                  </p>
                ))}
              </figcaption>
            </figure>
          </section>

          <CaseVideo src={aiReaderMeta.heroVideo} className="w-full" />

          <div className="flex w-full items-start gap-20">
            <div className="flex min-w-0 flex-1 flex-col gap-20">
              {/* Context / Overview (sticky target) */}
              <section
                id="overview-1"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <div className="flex w-full flex-col items-stretch gap-3">
                  <p className={`${label} text-ink`}>Context</p>
                  <p className={`${prose} ${measure}`}>{aiReaderMeta.context}</p>
                </div>

                <div id="empathize" className="scroll-mt-24">
                  <SectionBlock title="Today's reality: ChatGPT doesn't cover learning science">
                    <p className={`${prose} ${measure}`}>
                      Over 60% of students use AI to look up the answer. They
                      might achieve basic recall for what they learn, but these
                      same students show less ability at understanding,
                      analyzing or applying those concepts.
                    </p>
                    <CaseImage
                      src="/framer/fY6xrZ4wdpATkssh0R4tZZ0q2s.png"
                      alt="ChatGPT learning science gap"
                      width={2900}
                      height={1776}
                    />
                  </SectionBlock>
                </div>
              </section>

              {/* Define */}
              <section
                id="define"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="McGraw Hill's answer: AI Reader launched in eBook">
                  <div className={`flex flex-col gap-4 ${measure}`}>
                    <p className={prose}>
                      AI Reader in eBook launched in 2025, and within 3 months,
                      19,980 students were actively using the proof of concept.
                    </p>
                    <p className={prose}>
                      Smartbook has 3x as much usage, so the AI product manager
                      and I started to build a case for AI Reader in Smartbook,
                      to reach another 3.3M+ students.
                    </p>
                  </div>
                  <CaseImage
                    src="/framer/HiSw7wq5xDfLuIOG3IVp4PEOQBU.png"
                    alt="AI Reader launched in eBook"
                    width={5601}
                    height={2995}
                  />
                </SectionBlock>

                <SectionBlock
                  titleNode={
                    <h2 className={`${heading} ${measure}`}>
                      How might we put a successful feature like AI Reader into
                      a feature-robust assignment like{" "}
                      <strong className="font-semibold">Smartbook</strong>?
                    </h2>
                  }
                >
                  <div className="grid w-full grid-cols-1 gap-6 desktop:grid-cols-2">
                    {placementConcepts.map((item) => (
                      <CaseImage
                        key={item.src}
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                      />
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="I wanted to send students straight into deeply learning concepts">
                  <p className={`${prose} ${measure}`}>
                    Currently, students will read a Smartbook chapter, answer a
                    few questions to see what they learned, and then reread
                    about concepts they got wrong. AI Reader naturally found a
                    home to support students once they got a question wrong.
                  </p>
                  <CaseImage
                    src="/framer/RBARG01U6PsKXL4iJhlDZldgGvg.png"
                    alt="Smartbook flow with AI Reader after wrong answers"
                    width={7040}
                    height={2653}
                  />
                  <p className={`${prose} ${measure}`}>
                    I tried placing AI Reader directly within a question,
                    side-by-side to a question, and even turning AI Reader into
                    an AI prompt after a wrongly answered question.
                  </p>
                  <CaseImage
                    src="/framer/wGPhQHITUOs2WzZNuhn7fsdbCgA.png"
                    alt="AI Reader placement experiments"
                    width={18080}
                    height={8992}
                  />
                </SectionBlock>
              </section>

              {/* Design */}
              <section
                id="design"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Students do NOT read, so why make them?">
                  <p className={`${prose} ${measure}`}>
                    The standout idea was AI Reader embedded directly in
                    questions.
                  </p>
                  <CaseVideo src="/framer/oO6McWaBK05j58F6ne9z6jt6E.mp4" />
                </SectionBlock>

                <SectionBlock title="Should AI Reader be first or second next to authored content?">
                  <AuthoredCompare />
                </SectionBlock>

                <SectionBlock title="Since Smartbook was much more complex, should the form of AI Reader be more digestible?">
                  <p className={`${prose} ${measure}`}>
                    I tested AI Reader as a popup for each concept with
                    students.
                  </p>
                  <CaseImage
                    src="/framer/AYLEvki52uRU67aPgFhD00LSUJ8.png"
                    alt="AI Reader as a popup for each concept"
                    width={5319}
                    height={1886}
                  />
                  <p className={`${prose} ${measure}`}>
                    But students quickly pointed out the loss of persistent
                    history, and we knew this would be more troublesome for our
                    74% of students using Smartbook with their smart phones.
                  </p>
                  <CaseImage
                    src="/framer/rrbUeiLSr76Ljt2Fi5f8WKnnk.png"
                    alt="Persistent AI Reader history preferred over popup"
                    width={5760}
                    height={4096}
                  />
                </SectionBlock>

                <SectionBlock title="Two additional, hidden gems appeared through our constant feedback loop">
                  <p className={`${prose} ${measure}`}>
                    Students gave overwhelmingly positive responses when I tried
                    out AI Reader being openable directly beside every concept.
                    It became our main selling point.
                  </p>
                  <CaseVideo src="/framer/9NpsrVnLKXMnpGyL1GNRvRIu18.mp4" />
                  <p className={`${prose} ${measure}`}>
                    During interviews, I had noticed students switching between
                    the reading and questions tabs constantly when they forgot
                    what they were doing. Having the question stem show was a
                    top-loved idea that made its way into the product.
                  </p>
                  <CaseImage
                    src="/framer/dXJqiYICZ1CJYkWv5lNseg8d8.png"
                    alt="Question stem visible beside AI Reader"
                    width={3198}
                    height={2006}
                  />
                </SectionBlock>
              </section>

              {/* Impact */}
              <section
                id="impact"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Post launch, AI Reader in Smartbook brings deeper learning to the students looking for it">
                  <div className="flex w-full flex-col gap-2">
                    {impactMetrics.map((metric) => (
                      <div
                        key={metric}
                        className="rounded-sm border border-neutral-200 bg-white p-4"
                      >
                        <p className={prose}>{metric}</p>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <div id="impact-1" className="scroll-mt-24">
                  <SectionBlock title={reflection.processTitle}>
                    <p className={`${prose} ${measure}`}>
                      {reflection.processBody}
                    </p>
                    <CaseImage
                      src={reflection.processImage}
                      alt="AI Reader project team"
                      width={1920}
                      height={1080}
                    />
                  </SectionBlock>
                </div>
              </section>

              {/* Reflection */}
              <section
                id="reflect"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title={reflection.title}>
                  <div className={`flex flex-col gap-4 ${measure}`}>
                    {reflection.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)} className={prose}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </SectionBlock>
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
