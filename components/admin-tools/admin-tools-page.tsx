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
      className="-mt-header flex min-h-full w-full scroll-mt-16 flex-col items-center bg-paper-soft pt-header"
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
                    My first rounds in May were linear: select copies, review the pairings, then watch them run. In June I put that stepped workflow next to an in-line version, where admins could pair straight from their course list.
                  </p>
                  <IterationPair
                    shots={[
                      {
                        src: "/admin-tools/iteration-stepped.png",
                        alt: "Select Unpaired Courses to Pair screen with six copies selected and Cancel and Pair buttons",
                        caption: "June: a separate workflow for pairing",
                        width: 1440,
                        height: 1024,
                      },
                      {
                        src: "/admin-tools/iteration-in-line.png",
                        alt: "Course Pairings table with checkboxes and a Pair Course Copies button above it",
                        caption: "June: pairing in line with the course list",
                        width: 1440,
                        height: 1024,
                      },
                    ]}
                  />
                  <p className={`${prose} ${measure}`}>
                    The question came back in December, when we looked at dropping admins straight into a pairing workflow. It kept them focused, but they had to back out of it to manage the rest of their courses. The course list matched how admins think about their work, and how other McGraw Hill platforms handle courses and assignments. The current design starts from the list.
                  </p>
                </SectionBlock>

                <SectionBlock title="How do you design around one parent course at a time?">
                  <p className={`${prose} ${measure}`}>
                    In August we had to limit each batch to copies of a single parent course. We started with checkboxes that locked every other group once an admin picked a course. In September I tried a single choice per parent course, so the limit was clear before anyone ran into it.
                  </p>
                  <IterationPair
                    shots={[
                      {
                        src: "/admin-tools/iteration-one-parent-checkbox.png",
                        alt: "Course table with locked checkboxes and a tooltip saying you can only select courses from one parent course at a time",
                        caption: "Before: other groups lock after the first selection",
                        width: 1440,
                        height: 1036,
                      },
                      {
                        src: "/admin-tools/iteration-one-parent-radio.png",
                        alt: "Course table with one radio button per parent course and all four copies of the selected parent highlighted",
                        caption: "September: pick one parent, get all of its copies",
                        width: 1440,
                        height: 1036,
                      },
                    ]}
                  />
                  <p className={`${prose} ${measure}`}>
                    That was clearer, but it was all or nothing. Admins couldn&apos;t pair only a few copies, or select everything at once. The current design removes the limit, so one batch can include courses from anywhere in the list.
                  </p>
                </SectionBlock>

                <SectionBlock title="Cards or a table?">
                  <p className={`${prose} ${measure}`}>
                    In November I explored other ways to show parent courses and their copies. Cards gave each parent its own Pair button. A split view let admins move between parents without losing their place, but left less room for the table on a laptop.
                  </p>
                  <IterationPair
                    shots={[
                      {
                        src: "/admin-tools/iteration-cards.png",
                        alt: "Parent courses as expandable cards, each with a count of unpaired copies and a Pair Copies button",
                        caption: "November: expandable cards",
                        width: 1440,
                        height: 900,
                      },
                      {
                        src: "/admin-tools/iteration-split-view.png",
                        alt: "Parent courses listed on the left with the selected course and its four copies on the right",
                        caption: "November: split view",
                        width: 1440,
                        height: 900,
                      },
                    ]}
                  />
                  <p className={`${prose} ${measure}`}>
                    Cards worked well for viewing courses, but not for filtering and acting on many of them. Nesting copies under a parent would also struggle once a course could pair with more than one platform. The current design is one flat table, where admins can filter, compare and select across every course.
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
                    In May, each copy opened its own setup, where the admin confirmed the platform and picked an instructor. We chose the batch instead. Admins select their courses first, then assign every instructor on one screen. If a course has no instructor in the LMS, they find out before pairing starts.
                  </p>
                  <CaseImage
                    src="/admin-tools/iteration-assign-instructors.png"
                    alt="Assign Instructors screen listing three course copies, one flagged as missing an LMS instructor"
                    width={1440}
                    height={1036}
                  />
                </SectionBlock>

                <SectionBlock title="Where should progress live?">
                  <p className={`${prose} ${measure}`}>
                    The June prototype sent admins to a separate activity log. A later version returned them to the course list with everything collapsed, so it looked like nothing had changed. In the current design, courses move through a queue in the same table, and each row shows its own progress.
                  </p>
                  <IterationPair
                    shots={[
                      {
                        src: "/admin-tools/iteration-activity-log.jpg",
                        alt: "Activity Log page listing four course pairings with a progress bar for each",
                        caption: "June: progress in a separate activity log",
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

              {/* Vision */}
              <section id="vision" className="scroll-mt-24">
                <SectionBlock title="Where the vision landed">
                  <p className={`${prose} ${measure}`}>
                    This film shows where we took AXIS. It was highly successful within the company and at the admin onsite we organized, where we gathered feedback on AXIS as a platform and on the first version of bulk course pairing.
                  </p>
                  <video
                    src={adminToolsMeta.launchFilm}
                    poster={adminToolsMeta.launchFilmPoster}
                    aria-label="AXIS launch film, with music"
                    width={2080}
                    height={1440}
                    className="h-auto w-full rounded-sm border border-neutral-200"
                    controls
                    playsInline
                    preload="metadata"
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
