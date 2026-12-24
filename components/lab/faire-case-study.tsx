import { CaseImage, CaseVideo } from "@/components/assignment-manager/media";
import { Copy } from "@/components/lab/write-up";
import { SectionBlock } from "@/components/section-block";

const facts = [
  { label: "Role", value: "Product Design, UX Design, Strategy" },
  { label: "Duration", value: "1 Week" },
] as const;

/** Ethan's original Faire case study, brought over from his Framer site. */
export function FaireCaseStudy() {
  return (
    <div className="flex w-full flex-col gap-section">
      <SectionBlock title="Faire, a conceptual run tech company.">
        <Copy>
          <p>
            <strong>Faire Run Remix</strong> allows distance runners to
            &quot;remix&quot; pre-made run plans from trusted creators and edit
            suggested run workouts quickly from within Faire&apos;s Run
            Calendar. Distance runners can stick to their 16+ week running
            plans when life gets in the way, and be consistent with their goals
            by having an easier time with the populating process of managing a
            run plan.
          </p>
        </Copy>
        <dl className="flex w-full max-w-headline flex-col gap-6 tablet:flex-row tablet:gap-x-10">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <dt className="font-sans text-label text-ink">{fact.label}</dt>
              <dd className="font-sans text-body text-ink-soft">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </SectionBlock>

      <SectionBlock title="Overview">
        <Copy>
          <p>
            Training for my first marathon had me lost in a complicated world
            using multiple running plan PDFs, Apple Notes, Calendar, Strava,
            and Garmin Connect to schedule my runs.
          </p>
          <p>
            Local runners I asked have their own unique ways of planning runs
            in their schedule, but we came together with one common complaint:{" "}
            <strong>
              complex and inflexible planning leads to missing run workouts and
              not feeling ready on race day.
            </strong>
          </p>
          <p>
            Faire attempts to bridge the gap between calendars, running plans,
            and running data. Faire focuses on an all-in-one work workout and
            plan scheduler that supports run specifics like pace and heart rate
            zones.
          </p>
        </Copy>
      </SectionBlock>

      <SectionBlock title="Where Run Creation is Falling Short">
        <Copy>
          <p>
            Apps like Garmin Connect have a cumbersome process to create a run
            workout, and the only workouts that already exist are centered
            around stretching.
          </p>
          <p>
            Similarly, Garmin has very few pre-made workout plans, which
            don&apos;t go past a half marathon. This misses out on all the
            marathoners and iron mans.
          </p>
          <p>
            There are other opportunities to use popular plans, but they are
            either silo&apos;ed off behind a paywall or hidden away inside a
            Youtube video.
          </p>
          <p>
            Either way, you have two options: go down a long process by
            starting from scratch, or use an unchangeable pre-made plan.
          </p>
        </Copy>
      </SectionBlock>

      <SectionBlock title="Creating workouts and run schedules can be made simpler by using pre-made content that's easy to remix.">
        <CaseVideo src="/lab/faire/remix.mp4" />
      </SectionBlock>

      <SectionBlock title="Remixing a Run">
        <Copy>
          <p>
            Creating a run workout is how the calendar view is populated, so
            it&apos;s important that this process is quick and easy. That
            begins with suggested workouts that are filled in with the ability
            to remix.
          </p>
        </Copy>
        <CaseImage
          src="/lab/faire/remix-a-run.png"
          alt="Suggested plans shown collapsed and expanded, each with Add to Calendar and Remix buttons"
          width={1440}
          height={621}
        />
      </SectionBlock>

      <SectionBlock title="Trusted Run Plans">
        <Copy>
          <p>
            Having pre-made plans and suggested workouts makes the barrier of
            entry much lower for runners making a schedule. This gives new
            users a place to start, and expert runners a quicker way to create
            a run.
          </p>
          <p>
            Some popular running plans are locked behind pay walls or need to
            be copied from within a Youtube video. By having Running Plans
            created by people you trust from within the app, runners have a way
            to begin their plan within the app.
          </p>
        </Copy>
        <CaseImage
          src="/lab/faire/trusted-plans.png"
          alt="Four Faire screens: the calendar, local run ideas, a month of runs, and Find a Plan"
          width={1440}
          height={730}
        />
      </SectionBlock>

      <SectionBlock title="From Faire">
        <Copy>
          <p>
            In addition to trusted run plan creators, Faire creates its own
            suggested run based on previous performance of each individual user
            so that high quality content is available from the beginning.
          </p>
        </Copy>
        <CaseImage
          src="/lab/faire/from-faire.png"
          alt="Playlists of race goal times beside a Beginner’s Easy Marathon plan from Faire"
          width={1440}
          height={730}
        />
      </SectionBlock>

      <SectionBlock title="Remixing from anywhere">
        <Copy>
          <p>
            Runners are able to remix existing runs from the home screen and
            any step in the creation process.
          </p>
        </Copy>
      </SectionBlock>

      <SectionBlock title="Reflection">
        <Copy>
          <p>
            Running apps are some of the only third party apps I use on my
            phone, so I had a lot of opinions and ideas to think about. I was
            also able to have lot of runners available for feedback through my
            local running groups. This project taught me:
          </p>
          <ul className="list-disc pl-6">
            <li>If stuck on content, research may be incomplete.</li>
            <li>
              There&apos;s a fine line between too simple and overly
              complicated. Our job is to let others define that line for you.
            </li>
          </ul>
        </Copy>
      </SectionBlock>
    </div>
  );
}
