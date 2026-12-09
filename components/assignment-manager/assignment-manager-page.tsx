import type { ReactNode } from "react";
import Image from "next/image";

import { ArrowDown, CaseImage, CaseVideo } from "@/components/assignment-manager/media";
import { StickyNav } from "@/components/assignment-manager/sticky-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  assignmentManagerMeta,
  bulkPlacement,
  featureDemos,
  heroStats,
  impactStats,
  insightCards,
  journeySteps,
  nestingCompare,
  organizeModes,
  quotes,
  supportMetrics,
} from "@/lib/assignment-manager-data";

/** Framer case-study measure is 810px; token measure is 820 — match Framer. */
const measure = "w-full max-w-[810px]";
const prose =
  "font-sans text-lg font-normal leading-[1.6] text-ink-soft";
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
}: {
  title: string;
  children?: ReactNode;
  wideTitle?: boolean;
}) {
  return (
    <div className="flex w-full flex-col items-stretch gap-3">
      <h2 className={`${heading} ${wideTitle ? "w-full" : measure}`}>{title}</h2>
      {children}
    </div>
  );
}

function ComparePair({
  items,
}: {
  items: readonly {
    src: string;
    kind: "image" | "video";
    title: string;
    titleMuted?: boolean;
    body: string;
    width?: number;
    height?: number;
  }[];
}) {
  return (
    <div className="grid w-full grid-cols-1 gap-6 desktop:grid-cols-2 desktop:gap-6">
      {items.map((item) => (
        <figure key={item.title} className="flex w-full flex-col gap-4">
          {item.kind === "video" ? (
            <CaseVideo src={item.src} />
          ) : (
            <CaseImage
              src={item.src}
              alt=""
              width={item.width}
              height={item.height}
            />
          )}
          <figcaption className="flex flex-col gap-2">
            <p
              className={`${label} ${item.titleMuted ? "text-neutral-700" : "text-ink"}`}
            >
              {item.title}
            </p>
            <p className={prose}>{item.body}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function JourneyStep({
  text,
  accent,
  tone = "default",
}: {
  text: string;
  accent?: string;
  tone?: "default" | "alert";
}) {
  const alert = tone === "alert";
  return (
    <div
      className={`flex w-full items-center justify-center px-4 py-4 text-center font-mono text-sm leading-[1.4] tracking-[0.02em] ${
        alert
          ? "rounded-md bg-[#de5501] text-neutral-50"
          : "rounded-[2px] border border-neutral-200 bg-paper-soft text-ink-soft"
      }`}
      style={monoFeatures}
    >
      <p>
        {text}
        {accent ? <span className="text-[#de5501]">{accent}</span> : null}
      </p>
    </div>
  );
}

export function AssignmentManagerPage() {
  return (
    <div
      id="top"
      className="flex min-h-full w-full flex-col items-center bg-paper-soft"
    >
      <div className="flex w-full max-w-page flex-col items-center">
        <SiteHeader />

        <main className="flex w-full flex-col gap-10 px-4 pb-16 pt-10 tablet:px-6 tablet:pt-12 desktop:gap-10 desktop:px-pad desktop:pb-16 desktop:pt-16">
          {/* Overview */}
          <section
            id="overview"
            className="flex w-full scroll-mt-24 flex-col items-start gap-6"
          >
            <div className={`flex flex-col items-start gap-3 ${measure}`}>
              <div className="flex items-start gap-2">
                <Image
                  src={assignmentManagerMeta.logo}
                  alt=""
                  width={24}
                  height={24}
                  className="mt-0.5 size-6 shrink-0"
                />
                <p
                  className="font-sans text-base leading-[1.5] tracking-[0.02em] text-ink-soft"
                  style={monoFeatures}
                >
                  {assignmentManagerMeta.role}
                </p>
              </div>

              <h1 className="font-sans text-[2rem] font-normal leading-[1.15] tracking-[-0.02em] text-ink">
                {assignmentManagerMeta.title}
              </h1>

              <p className={prose}>{assignmentManagerMeta.summary}</p>
            </div>

            <div className="flex w-full max-w-measure flex-col gap-6 tablet:flex-row tablet:flex-wrap tablet:gap-x-10 tablet:gap-y-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="flex min-w-[8rem] flex-col gap-1.5">
                  <p
                    className="font-sans text-2xl font-normal leading-[1.15] tracking-[-0.015em] text-ink"
                    style={monoFeatures}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="font-sans text-base leading-[1.5] tracking-[0.02em] text-ink-muted"
                    style={monoFeatures}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={assignmentManagerMeta.prototypeHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-[4px] bg-ink px-4 py-3 font-sans text-base font-semibold leading-[1.25] tracking-[0.02em] text-paper-soft transition-colors hover:bg-ink-strong"
            >
              Try Live Prototype
            </a>
          </section>

          <CaseVideo src={assignmentManagerMeta.heroVideo} className="w-full" />

          <div className="flex w-full items-start gap-20">
            <div className="flex min-w-0 flex-1 flex-col gap-20">
              {/* Context */}
              <SectionBlock title="Context">
                <p className={`${prose} ${measure}`}>
                  SIMnet is McGraw Hill&apos;s learning platform for computer
                  software, and assignment management is where instructors live
                  and breathe. Despite being the most-used feature in the
                  product, it consistently ranked last in NPS.
                </p>
              </SectionBlock>

              {/* Define */}
              <section
                id="define"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Instructors hit two walls: finding features and using them">
                  <p className={`${prose} ${measure}`}>
                    Customer specialists I spoke with shared similar stories
                    about instructors most often{" "}
                    <strong className="font-semibold text-ink-soft">
                      needing help
                    </strong>{" "}
                    on already available features, and the analytics backed them
                    up. When I tasked instructors (n=10), I uncovered the ones
                    they struggled most on.
                  </p>

                  <div className="flex w-full flex-col gap-2 rounded-md bg-neutral-100 p-4 tablet:flex-row">
                    {supportMetrics.map((metric) => (
                      <div
                        key={metric}
                        className="flex flex-1 rounded-md bg-white p-4"
                      >
                        <p className={prose}>{metric}</p>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Instructors like Pam resorted to tedious workarounds">
                  <p className={`${prose} ${measure}`}>
                    The 5 instructors I interviewed brought clarity to what was
                    challenging about management. For instructors like Pam, even
                    when she navigated to the right space, she resorted to
                    editing assignments one at a time just to get things done.
                  </p>
                  <CaseImage
                    src="/framer/xZFFonnLG2i7YLrh5tvjgPS7BWE.png"
                    alt="Instructor interview insight over the Course Organizer"
                    width={3820}
                    height={1612}
                  />
                </SectionBlock>

                <SectionBlock title="How might we help instructors find and use assignment management features on their own?">
                  <div className="flex w-full flex-col gap-2 rounded-sm bg-neutral-100 p-4">
                    {journeySteps.top.map((step, index) => (
                      <div key={step.text} className="flex flex-col items-center gap-2">
                        <JourneyStep {...step} />
                        {index < journeySteps.top.length - 1 ? (
                          <ArrowDown />
                        ) : (
                          <div className="flex w-full justify-center gap-[30%]">
                            <ArrowDown className="-rotate-[30deg]" />
                            <ArrowDown className="rotate-[30deg]" />
                          </div>
                        )}
                      </div>
                    ))}

                    <div className="grid w-full grid-cols-1 gap-6 tablet:grid-cols-2">
                      <div className="flex flex-col items-center gap-2">
                        {journeySteps.left.map((step) => (
                          <JourneyStep key={step.text} {...step} />
                        ))}
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        {journeySteps.right.map((step, index) => (
                          <div
                            key={step.text}
                            className="flex w-full flex-col items-center gap-2"
                          >
                            <JourneyStep {...step} />
                            {index < journeySteps.right.length - 1 ? (
                              <ArrowDown />
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </SectionBlock>
              </section>

              {/* Design */}
              <section
                id="design"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="One workspace eliminates instructors needing to context switch">
                  <p className={`${prose} ${measure}`}>
                    I unified everything into a tree grid – the same pattern
                    used in Jira, Canvas, and Google Drive, with folders always
                    visible and every action reachable without switching spaces.
                  </p>
                  <CaseImage
                    src="/framer/M3xp4XdcJgGy2Tubyye7NNXJ74E.png"
                    alt="Unified assignment workspace tree grid"
                    width={5760}
                    height={2545}
                  />
                  <div className="grid w-full grid-cols-1 gap-4 rounded-sm bg-neutral-100 p-4 desktop:grid-cols-3">
                    {featureDemos.map((demo) => (
                      <figure key={demo.title} className="flex flex-col gap-2">
                        <p className={`${label} text-ink`}>{demo.title}</p>
                        <CaseVideo src={demo.src} />
                      </figure>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Bulk editing gets placed where instructors look first">
                  <p className={`${prose} ${measure}`}>
                    In the existing product, bulk editing was hidden under drag
                    selections. Since it&apos;s a core action, I iterated on
                    finding the right home for it.
                  </p>
                  <ComparePair items={bulkPlacement} />
                </SectionBlock>

                <SectionBlock title="Dragging is expected to reorder, not select and take action">
                  <p className={`${prose} ${measure}`}>
                    Instructors expect drag to reorder, so I used checkboxes for
                    selections and bulk edits instead. I moved bulk actions to
                    the top left, where half of our core actions already lived.
                  </p>
                  <CaseImage
                    src="/framer/CfghTZBMAY4KxNVoImRKgesM.png"
                    alt="Checkbox selection instead of drag-to-select"
                  />
                </SectionBlock>

                <SectionBlock title="Nobody at the company could ship accessible drag-and-drop">
                  <p className={`${prose} ${measure}`}>
                    My PM and team couldn&apos;t agree on a solution because
                    accessible references and pre-built grids all had gaps that
                    made them fall short. Across the whole org, teams were
                    cutting features from roadmaps and replacing drag
                    interactions with single-click solutions.
                  </p>
                  <CaseImage
                    src="/framer/6ofSVEr7t18JlQmwA1vKsuGSX8w.png"
                    alt="Accessible drag-and-drop reference gaps"
                  />
                </SectionBlock>

                <SectionBlock title="To break the deadlock, I learned both sides">
                  <p className={`${prose} ${measure}`}>
                    I dove into WCAG 2.2 AA criteria alongside our product
                    requirements, understanding both sides well enough to find
                    where they could meet. Accessibility annotations usually
                    happen near delivery, but I moved them earlier so decisions
                    could be made with both sides at the table.
                  </p>
                  <CaseImage
                    src="/framer/PsHqPXrnXjGaU8z51dpHbjeHM.png"
                    alt="Accessibility annotations mapped to product requirements"
                  />
                </SectionBlock>

                <SectionBlock title="I assumed instructors wanted everything up front, but some still struggled">
                  <div className="grid w-full grid-cols-1 gap-2 tablet:grid-cols-3">
                    {insightCards.map((card) => (
                      <div
                        key={card.title}
                        className={`flex flex-col gap-2.5 rounded-sm p-4 ${
                          card.tone === "alert"
                            ? "bg-orange-600 text-paper-soft"
                            : "bg-white text-ink"
                        }`}
                      >
                        <p
                          className={`${label} ${
                            card.tone === "alert" ? "text-paper-soft" : "text-ink"
                          }`}
                        >
                          {card.title}
                        </p>
                        <p
                          className={`${prose} ${
                            card.tone === "alert"
                              ? "text-paper-soft"
                              : "text-ink-soft"
                          }`}
                        >
                          {card.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Is a separate organize mode still discoverable?">
                  <p className={`${prose} ${measure}`}>
                    Instructors usually organize their assignments and schedule
                    at the start of a semester, so I pitched putting organize
                    into a separate yet identical mode.
                  </p>
                  <ComparePair items={organizeModes} />
                </SectionBlock>

                <SectionBlock title="The healthiest level of nesting is a compromise">
                  <div className="grid w-full grid-cols-1 gap-6 desktop:grid-cols-2">
                    {nestingCompare.map((item) => (
                      <figure key={item.title} className="flex flex-col gap-4">
                        <CaseImage
                          src={item.src}
                          alt=""
                          width={item.width}
                          height={item.height}
                        />
                        <figcaption className="flex flex-col gap-2">
                          <p className={`${label} text-ink`}>{item.title}</p>
                          <p className={prose}>{item.body}</p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                  <CaseImage
                    src="/framer/Zdy2PTSGHZXVxLsZVgMVGThB3M.png"
                    alt="Nested folder edge cases"
                  />
                  <p className={`${prose} w-full`}>
                    In reality, nested folders had heavy usage up to 3 levels
                    and are a market differentiator, so I mapped edge cases with
                    developers.
                  </p>
                  <CaseImage
                    src="/framer/FU0lspTBIggaiIIBRror8eXKE.png"
                    alt="Final nesting rules with developers"
                  />
                </SectionBlock>

                <SectionBlock title="The final solution: two modes, one workspace">
                  <p className={`${prose} ${measure}`}>
                    Stakeholders agreed, so I moved organize into its own space.
                    An identical layout with drag handles instead of checkboxes
                    made the transition feel familiar rather than learning
                    something new. This removed confusion from them being
                    together.
                  </p>
                  <CaseVideo src={assignmentManagerMeta.heroVideo} />
                </SectionBlock>
              </section>

              {/* Impact */}
              <section
                id="impact"
                className="flex scroll-mt-24 flex-col gap-10"
              >
                {impactStats.map((stat) => (
                  <SectionBlock key={stat.title} title={stat.title}>
                    <p className={`${prose} ${measure}`}>{stat.body}</p>
                  </SectionBlock>
                ))}

                <SectionBlock title="What instructors said">
                  <div className="grid w-full grid-cols-1 gap-2 tablet:grid-cols-3">
                    {quotes.map((quote) => (
                      <blockquote
                        key={quote.text}
                        className="rounded-sm p-4 text-lg leading-[1.6]"
                        style={{ backgroundColor: quote.bg, color: quote.color }}
                      >
                        {quote.text}
                      </blockquote>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="9 designers & 4 products adopted my patterns">
                  <p className={`${prose} ${measure}`}>
                    The accessible tree grid interaction patterns solved my
                    team&apos;s deadlock, and 9 other designers on 4 different
                    products used it as reference.
                  </p>
                  <CaseImage
                    src="/framer/VR6pBw00zaXuiPStaoMZr1FtVrM.png"
                    alt="Designers adopting the tree grid patterns"
                  />
                </SectionBlock>
              </section>

              {/* Reflection */}
              <section
                id="reflection"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Instincts are a starting point, not a conclusion">
                  <div className={`flex flex-col gap-4 ${measure}`}>
                    <p className={prose}>
                      I was convinced instructors wanted everything in one
                      workspace; it&apos;s how I&apos;d want it, and how anyone
                      comfortable with modern software tools would expect it to
                      work.
                    </p>
                    <p className={prose}>
                      Testing with instructors, however, told a different story,
                      and I had to stay curious enough to let the data lead. The
                      best solution wasn&apos;t the one I started with or the
                      one I validated in the middle. It was the one testing
                      found for us.
                    </p>
                  </div>
                </SectionBlock>

                <SectionBlock
                  title="Know your product partners as well as you know your users"
                  wideTitle
                >
                  <CaseImage
                    src="/framer/5Au3F4uherFCqAbKnpczyRIdU.png"
                    alt="Working with product partners"
                    width={1920}
                    height={1080}
                  />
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
