import type { ReactNode } from "react";
import Image from "next/image";

import { CaseImage, CaseVideo } from "@/components/assignment-manager/media";
import { StickyNav } from "@/components/admin-tools/sticky-nav";
import { SiteFooter } from "@/components/site-footer";
import { adminToolsMeta, heroStats, pairingMetrics } from "@/lib/admin-tools-data";

/** Framer case-study measure is 810px; token measure is 820 — match Framer. */
const measure = "w-full max-w-measure";
const prose =
  "font-sans text-prose font-normal text-ink-soft";
const heading =
  "font-sans text-heading font-normal text-ink";

function SectionBlock({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col items-stretch gap-6">
      <h2 className={`${heading} ${measure}`}>{title}</h2>
      {children}
    </div>
  );
}

type Shot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

/** Two iterations next to each other; stacks on phones. */
function IterationPair({ shots }: { shots: [Shot, Shot] }) {
  return (
    <div className="grid w-full items-start gap-6 tablet:grid-cols-2">
      {shots.map(({ caption, ...image }) => (
        <figure key={image.src} className="flex flex-col gap-2">
          <CaseImage {...image} />
          <figcaption className="font-sans text-caption text-ink-muted">
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function AdminToolsPage() {
  return (
    <div
      id="top"
      className="flex min-h-full w-full scroll-mt-16 flex-col items-center bg-paper-soft"
    >
      <div className="flex w-full max-w-case flex-col items-center">
        <main className="flex w-full flex-col gap-10 px-5 pb-16 pt-10 tablet:px-10 tablet:pt-12 desktop:gap-10 desktop:pb-16 desktop:pt-16">
          {/* Overview */}
          <section
            id="overview"
            className="flex w-full scroll-mt-24 flex-col items-start gap-6"
          >
            <div className={`flex flex-col items-start gap-3 ${measure}`}>
              <div className="flex items-start gap-2">
                <Image
                  src={adminToolsMeta.logo}
                  alt=""
                  width={24}
                  height={24}
                  className="mt-0.5 size-6 shrink-0"
                />
                <p
                  className="font-sans text-body text-ink-soft"
                >
                  {adminToolsMeta.role}
                </p>
              </div>

              <h1 className="font-sans text-title font-normal text-ink">
                {adminToolsMeta.title}
              </h1>

              <p className={prose}>{adminToolsMeta.summary}</p>
            </div>

            <div className="flex w-full max-w-measure flex-col gap-6 tablet:flex-row tablet:flex-wrap tablet:gap-x-10 tablet:gap-y-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="flex min-w-[8rem] flex-col gap-1.5">
                  <p
                    className="font-sans text-stat font-normal text-ink"
                  >
                    {stat.value}
                  </p>
                  <p
                    className="font-sans text-body text-ink-muted"
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={adminToolsMeta.prototypeHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-sm bg-ink px-4 py-3 font-sans text-label text-paper-soft transition-colors hover:bg-ink-strong"
            >
              Try Live Prototype
            </a>
          </section>

          <CaseVideo src={adminToolsMeta.heroVideo} className="w-full" />

          <div className="flex w-full items-start gap-20">
            <div className="flex min-w-0 flex-1 flex-col gap-20">
              {/* Context */}
              <SectionBlock title="Context">
                <p className={`${prose} ${measure}`}>
                  AXIS brings an institution&apos;s McGraw Hill courses, people
                  and reports into one place, across Connect, SIMnet, ALEKS and
                  Sharpen. One of an admin&apos;s biggest jobs there is pairing:
                  linking each course in their school&apos;s LMS to its McGraw
                  Hill platform.
                </p>
              </SectionBlock>

              {/* Define */}
              <section
                id="define"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Pairing one course at a time cost many admins a week">
                  <p className={`${prose} ${measure}`}>
                    Admins had no way to pair courses together, so the work grew with every section they were responsible for, right before a semester started.
                  </p>

                  <div className="flex w-full flex-col gap-2 rounded-md bg-neutral-100 p-4 tablet:flex-row">
                    {pairingMetrics.map((metric) => (
                      <div
                        key={metric}
                        className="flex flex-1 rounded-md bg-white p-4"
                      >
                        <p className={prose}>{metric}</p>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="When something went wrong, admins had to impersonate the instructor">
                  <p className={`${prose} ${measure}`}>
                    Assignments might not be linked correctly, or a setting could be off, like an instructor being added as a secondary instructor. To fix it, the admin had to step into that instructor&apos;s account.
                  </p>
                </SectionBlock>

                <SectionBlock title="Interviews with ~15 admins set the priority">
                  <p className={`${prose} ${measure}`}>
                    Before I joined, an external team sat down with about 15 admins to map their weekly workload and ask which tools would matter most. I analyzed those interviews and helped set our priorities from them.
                  </p>
                </SectionBlock>
              </section>

              {/* Design */}
              <section
                id="design"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Should pairing be linear or non-linear?">
                  <p className={`${prose} ${measure}`}>
                    I worked through six rounds of pairing between May 26 and June 3. The first ones were linear: select copies, review the pairings, then watch them run. By June 3 the steps were gone, and admins could select courses and pair them from one page.
                  </p>
                  <figure className="flex flex-col gap-2">
                    <CaseImage
                      src="/admin-tools/iteration-may-28.png"
                      alt="Early pairing design with three numbered steps across the top and a Review Pairings button"
                      width={1020}
                      height={944}
                    />
                    <figcaption className="font-sans text-caption text-ink-muted">
                      May 28: three steps, with a review before pairing
                    </figcaption>
                  </figure>
                </SectionBlock>

                <SectionBlock title="Cards or a table?">
                  <p className={`${prose} ${measure}`}>
                    The early rounds stacked courses as cards, with each group of copies sitting under the course they came from. The next version was a table that kept that grouping: admins picked one parent course to pair all of its copies.
                  </p>
                  <IterationPair
                    shots={[
                      {
                        src: "/admin-tools/iteration-june-3.jpg",
                        alt: "Course copies stacked as cards under two parent courses",
                        caption: "First: cards, grouped by parent course",
                        width: 1024,
                        height: 844,
                      },
                      {
                        src: "/admin-tools/iteration-parent-table.jpg",
                        alt: "Table of parent courses with one row expanded to show four copies that are not paired",
                        caption: "Next: a table that expands to show copies",
                        width: 1440,
                        height: 1036,
                      },
                    ]}
                  />
                  <p className={`${prose} ${measure}`}>
                    The current design lists every course in one flat table. Status, platform, instructor and student count line up, and admins can filter and select across courses instead of opening one parent at a time.
                  </p>
                  <CaseImage
                    src="/admin-tools/pairing-table.jpg"
                    alt="Manage Courses table with 15 accounting courses selected and a Pair Courses action"
                    width={3120}
                    height={2160}
                  />
                </SectionBlock>

                <SectionBlock title="One by one on a single screen, or one bulk batch?">
                  <p className={`${prose} ${measure}`}>
                    On May 28, each copy opened its own setup, where the admin confirmed the platform and picked an instructor. We chose the batch instead. Admins select as many courses as they need and pair them with one action.
                  </p>
                </SectionBlock>

                <SectionBlock title="Where should progress live?">
                  <p className={`${prose} ${measure}`}>
                    The June 3 prototype sent admins to a separate activity log to follow their pairings. In the current design, courses move through a queue in the same table, and each row shows its own progress.
                  </p>
                  <IterationPair
                    shots={[
                      {
                        src: "/admin-tools/iteration-activity-log.jpg",
                        alt: "Activity Log page listing four course pairings with a progress bar for each",
                        caption: "June 3: progress in a separate activity log",
                        width: 1024,
                        height: 768,
                      },
                      {
                        src: "/admin-tools/pairing-progress.jpg",
                        alt: "Manage Courses table with one course pairing and others waiting in the queue",
                        caption: "Current design: progress in each row",
                        width: 2200,
                        height: 1400,
                      },
                    ]}
                  />
                </SectionBlock>

                <SectionBlock title="The solution: filter, select, pair">
                  <p className={`${prose} ${measure}`}>
                    An admin can narrow the list to one program, select every course in it and pair them together. A notification lets them know when the batch is done.
                  </p>
                  <CaseVideo src={adminToolsMeta.pairingVideo} />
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
