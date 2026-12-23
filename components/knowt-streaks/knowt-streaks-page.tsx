import type { ReactNode } from "react";
import Image from "next/image";

import { CaseImage } from "@/components/assignment-manager/media";
import { StickyNav } from "@/components/knowt-streaks/sticky-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  commonGoals,
  heroStats,
  knowtStreaksMeta,
  personas,
  streakCompare,
  whyStreaks,
} from "@/lib/knowt-streaks-data";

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

function PhoneVideo({
  src,
  framed = false,
}: {
  src: string;
  framed?: boolean;
}) {
  const video = (
    <video
      src={src}
      className={
        framed
          ? "h-full w-auto max-w-full"
          : "h-auto w-full max-w-[406px]"
      }
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    />
  );

  if (!framed) {
    return (
      <div className="mx-auto w-full max-w-[406px] overflow-hidden rounded-sm border border-neutral-200 bg-[#f3f9f8]">
        {video}
      </div>
    );
  }

  return (
    <div className="flex aspect-[1.42596] w-full items-center justify-center overflow-hidden rounded-sm border border-neutral-200 bg-[#f3f9f8] py-4">
      {video}
    </div>
  );
}

export function KnowtStreaksPage() {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-paper-soft">
      <SiteHeader />
      <div className="flex w-full max-w-case flex-col items-center">
        <main className="flex w-full flex-col gap-10 px-5 pb-16 pt-10 tablet:px-10 tablet:pt-12 desktop:gap-10 desktop:pb-16 desktop:pt-16">
          <section
            id="overview"
            className="flex w-full scroll-mt-24 flex-col items-start gap-6"
          >
            <div className={`flex flex-col items-start gap-3 ${measure}`}>
              <h1 className="font-sans text-[2rem] font-normal leading-[1.15] tracking-[-0.02em] text-ink">
                {knowtStreaksMeta.title}
              </h1>
              <p className={prose}>{knowtStreaksMeta.summary}</p>
            </div>

            <div className="flex w-full max-w-measure flex-col gap-6 tablet:flex-row tablet:flex-wrap tablet:gap-x-10 tablet:gap-y-4">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex min-w-[8rem] flex-col gap-1.5"
                >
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
          </section>

          <div className="w-full overflow-hidden rounded-sm border border-neutral-200">
            <Image
              src={knowtStreaksMeta.heroImage}
              alt={knowtStreaksMeta.heroAlt}
              width={2400}
              height={1350}
              className="h-auto w-full"
              sizes="(min-width: 1000px) 1100px, (min-width: 810px) calc(100vw - 48px), calc(100vw - 32px)"
              priority
            />
          </div>

          <div className="flex w-full items-start gap-20">
            <div className="flex min-w-0 flex-1 flex-col gap-20">
              <section
                id="overview-1"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <div className="flex w-full flex-col items-stretch gap-3">
                  <p className={`${label} text-ink`}>Context</p>
                  <p className={`${prose} ${measure}`}>
                    {knowtStreaksMeta.context}
                  </p>
                </div>
              </section>

              <section
                id="empathize"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Knowt was growing fast, but 70% of new users never came back after their first week.">
                  <p className={`${prose} ${measure}`}>
                    I reached out to 3 individuals with different backgrounds to
                    understand their goals, needs, and motivations when it comes
                    to studying with Knowt.
                  </p>
                  <div className="grid w-full grid-cols-1 gap-4 desktop:grid-cols-3">
                    {personas.map((persona) => (
                      <div
                        key={persona.title}
                        className="flex flex-col gap-2 rounded-sm border border-neutral-200 bg-white p-4"
                      >
                        <p className={`${label} text-ink`}>{persona.title}</p>
                        <p className={prose}>{persona.body}</p>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Common goals">
                  <div className="grid w-full grid-cols-1 gap-4 desktop:grid-cols-3">
                    {commonGoals.map((goal) => (
                      <div
                        key={goal}
                        className="rounded-sm border border-neutral-200 bg-white p-4"
                      >
                        <p className={prose}>{goal}</p>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Why Streaks?">
                  <div className="flex w-full flex-col gap-3">
                    {whyStreaks.map((item) => (
                      <div
                        key={item.label}
                        className="flex w-full flex-col gap-1 rounded-sm border border-neutral-200 bg-white p-4"
                      >
                        <p className={`${label} text-ink`}>{item.label}</p>
                        <p className={prose}>{item.body}</p>
                      </div>
                    ))}
                  </div>
                </SectionBlock>
              </section>

              <section
                id="objective"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="What shape will this feature take?">
                  <p className={`${prose} ${measure}`}>
                    Individuals I interviewed mentioned helpful streak features
                    like Duolingo and Anki that keep them motivated while
                    studying for exams and languages, so I reviewed them and
                    analyzed the features best suited for Knowt.
                  </p>
                  <CaseImage
                    src="/framer/3iqMpTJ9hMcxlTOBDmExpL60hY.png"
                    alt="Anki heatmap and Duolingo streak references"
                    width={2880}
                    height={1800}
                  />
                  <p className={`${prose} ${measure}`}>
                    Passive Streaks like Anki&apos;s Heatmap were shareable with
                    friends, but not very useful for motivation. Active Streaks
                    like Duolingo&apos;s Streaks were very good at motivating
                    people to study, especially with the cute owl, notifications,
                    and gamification.
                  </p>
                  <CaseImage
                    src="/framer/uG6fe18NgSkh7WuUTL65MEwxk.png"
                    alt="Comparison of Anki Heatmap, Duolingo Streaks, and Knowt Streaks"
                    width={2880}
                    height={1800}
                  />
                </SectionBlock>

                <SectionBlock title="Defining the necessary features">
                  <p className={`${prose} ${measure}`}>
                    Before wire-framing, I laid out the experience at each stage
                    of the streaks feature to make sure wireframes reflected what
                    users expected at each stage of their journey from awareness
                    to logging in 20 days after their last streak day.
                  </p>
                  <CaseImage
                    src="/framer/26Y5qWdMReDqCJmwWacD1HejFI.png"
                    alt="Knowt Streaks journey map from awareness to long term use"
                    width={6861}
                    height={3812}
                  />
                </SectionBlock>
              </section>

              <section
                id="iteration"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Students seek an optional feature for setting goals, staying motivated, and sharing progress." />

                <SectionBlock title="Passive vs. Active Streaks">
                  <div className="grid w-full grid-cols-1 gap-6 desktop:grid-cols-2 desktop:gap-6">
                    {streakCompare.map((item) => (
                      <figure
                        key={item.title}
                        className="flex w-full flex-col gap-4"
                      >
                        <PhoneVideo src={item.video} />
                        <figcaption className="flex flex-col gap-3">
                          <p className={`${label} text-ink`}>{item.title}</p>
                          <p className={prose}>{item.body}</p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Goldilocks Streaks – Not too active, not too passive">
                  <p className={`${prose} ${measure}`}>
                    Students want an easy way to set goals, stay motivated, and
                    share with friends. The feature should be optional, set goals
                    by minutes or cards per day, shoutout Kai (fan favorite), and
                    promote share-ability/flex-ability.
                  </p>
                </SectionBlock>

                <SectionBlock title="Integrating throughout Knowt">
                  <p className={`${prose} ${measure}`}>
                    I explored putting the streaks feature as a modal above
                    quizzes, the primary action, but it hides them. Putting
                    streaks below risks users not ever discovering streaks.
                    Placing streaks on the profile page was also invisible, as
                    most users rarely visited it. For an optional feature,
                    placing streaks in the top bar where it is visible and
                    non-intrusive help learners get to quizzes and other content.
                  </p>
                  <CaseImage
                    src="/framer/uyQKCCmejizshs2GA7LXpRcFaXo.png"
                    alt="Streaks placement experiments on the Knowt home screen"
                    width={2880}
                    height={2678}
                  />
                  <p className={`${prose} ${measure}`}>
                    After a quiz is taken, it was important to notify the user
                    that they are making progress on their streak. Using Kai to
                    tie everything together allowed the screen to not change but
                    provide additional information.
                  </p>
                  <CaseImage
                    src="/framer/n0DpnyBmvS7LxRKJLMnWSzw7oRs.png"
                    alt="Streak progress shown after a quiz"
                    width={2880}
                    height={2760}
                  />
                </SectionBlock>
              </section>

              <section
                id="features"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Key features">
                  <PhoneVideo
                    src="/framer/GcUX5tRAl8niZt2Q7EyrDNFnmg.mp4"
                    framed
                  />
                </SectionBlock>

                <SectionBlock title="Streaks – Goal setting, sharing, & motivating">
                  <div className={`flex flex-col gap-4 ${measure}`}>
                    <p className={prose}>
                      Streaks is a non intrusive feature to motivate learners to
                      study consistently. They can create goals that aim to
                      complete a certain amount of cards or time per day.
                    </p>
                    <p className={prose}>
                      The calendar lets users analyze their past results and plan
                      for exam dates.
                    </p>
                  </div>
                  <CaseImage
                    src="/framer/7hNDCZS42ohM4AL3AFJJI3Kqk.png"
                    alt="Knowt Streaks goal and calendar screens"
                    width={2880}
                    height={2770}
                  />
                </SectionBlock>

                <SectionBlock title="Integrated throughout Knowt">
                  <p className={`${prose} ${measure}`}>
                    Streaks are present on the home screen and after the first
                    quiz of the day. The feature needed to be optional and simple
                    so learners could stay focused on studying.
                  </p>
                  <CaseImage
                    src="/framer/vxtNzF05hGOCaoMmnukw5WfHVk4.png"
                    alt="Streak reminder after a quiz compared with the previous screen"
                    width={2880}
                    height={2770}
                  />
                </SectionBlock>

                <SectionBlock title="Rewarding learners">
                  <p className={`${prose} ${measure}`}>
                    Streaks reward learners in small ways throughout the site and
                    serve as reminders of the progress they are making towards
                    their learning goals.
                  </p>
                </SectionBlock>
              </section>

              <section
                id="reflect"
                className="flex scroll-mt-24 flex-col gap-12"
              >
                <SectionBlock title="Reflection">
                  <p className={`${prose} ${measure}`}>
                    I really enjoyed this passion project as I involved a heavy
                    amount of research to inform decisions I made. I got to
                    practice integrating a feature into an existing app, using
                    their design system, and creating graphics to gain buy-in for
                    this feature!
                  </p>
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
