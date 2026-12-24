import type { ReactNode } from "react";

import { ArrowDown, CaseImage } from "@/components/assignment-manager/media";
import { Copy, SubBlock } from "@/components/lab/write-up";
import { SectionBlock } from "@/components/section-block";

const facts = [
  { label: "Team", value: "1 Product Owner, 2 Developers" },
  { label: "Role", value: "UX Research, Product Design" },
  { label: "Timeline", value: "3 months" },
] as const;

const personas = [
  {
    name: "Business Leaders",
    intro: "Meeting-filled people who ",
    emphasis: "make decisions at a high level and leave the details to the BPF.",
    goals: [
      "Learn best practices for a more gender equal workplace",
      "Help employees on team adoption of gender equality initiatives",
      "Provide valuable, research-backed initiatives to leadership to make decisions on company policies",
    ],
    needs: [
      "A resource that has easily shareable information. PDF, email, and website",
      "Expects resource to be scannable since some sections will not apply to her group",
      "Wants to be able to send links to resources and search for specific content",
    ],
  },
  {
    name: "Employees",
    intro: "Individuals working in low data areas who ",
    emphasis: "have limited access to PDFs and high-res images.",
    goals: [
      "Contribute to company culture and do their part in providing an inclusive work environment",
      "Digest short and easy to read material so it does not impact their job speed",
      "Share materials with other coworkers when asked",
    ],
    needs: [
      "Guided material that provides actionable steps to follow",
      "Digest short and easy to read material so it does not impact their job speed",
      "An always up-to-date reference that they can access in the field (low data environment)",
    ],
  },
] as const;

type Step = { title: string; text?: string; tone?: "problem" | "solved" };

const journey: Step[] = [
  {
    title: "Find Best Practices",
    text: "Managers collaborated with Engendering Industries to identify best practices for their company to implement.",
  },
  {
    title: "Copy-paste or screenshot practices",
    text: "Then, they paste text or images into a document, presentation, or email.",
    tone: "problem",
  },
  {
    title: "Send blurry images or large PDFs to employees",
    text: "And give it to employees via email or in person.",
    tone: "problem",
  },
];

const userFlow: Step[] = [
  { title: "View the Best Practices Framework" },
  { title: "Add relevant practices to MyPlan" },
  { title: "View added practices to MyPlan" },
  {
    title: "Distribute MyPlan to employees by copy-paste or link",
    text: "Instead of business leaders compile and send these resources themselves.",
    tone: "solved",
  },
];

const stepBorder = {
  problem: "border-orange-500",
  solved: "border-green",
} as const;

/** A stage of the process, named in small type above its first section. */
function Stage({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-tight">
      <p className="font-sans text-body text-ink-muted">{label}</p>
      {children}
    </div>
  );
}

function PersonaCard({ persona }: { persona: (typeof personas)[number] }) {
  return (
    <div className="flex w-full flex-col gap-4 rounded-md bg-neutral-100 p-4 tablet:p-6">
      <div className="flex flex-col gap-tight">
        <h3 className="font-sans text-subheading text-ink">{persona.name}</h3>
        <p className="max-w-measure font-sans text-prose text-pretty text-ink-soft">
          {persona.intro}
          <strong>{persona.emphasis}</strong>
        </p>
      </div>
      {(["goals", "needs"] as const).map((key) => (
        <div key={key} className="flex flex-col gap-tight rounded-md bg-white p-4">
          <h4 className="font-sans text-label text-ink">
            {key === "goals" ? "Goals" : "Needs"}
          </h4>
          <ul className="grid gap-x-6 gap-y-3 font-sans text-body text-pretty text-ink-soft tablet:grid-cols-3">
            {persona[key].map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="flex w-full max-w-headline flex-col gap-3">
      {steps.map((step, index) => (
        <li key={step.title} className="flex flex-col items-center gap-3">
          <div
            className={`flex w-full flex-col gap-1 rounded-md border p-4 ${step.tone ? stepBorder[step.tone] : "border-neutral-300"}`}
          >
            <p className="font-sans text-label text-ink">{step.title}</p>
            {step.text ? (
              <p className="font-sans text-body text-pretty text-ink-soft">
                {step.text}
              </p>
            ) : null}
          </div>
          {index < steps.length - 1 ? <ArrowDown /> : null}
        </li>
      ))}
    </ol>
  );
}

function ImagePair({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <div className="grid w-full gap-4 tablet:grid-cols-2">
      {images.map((image) => (
        <CaseImage key={image.src} {...image} width={2880} height={1718} />
      ))}
    </div>
  );
}

/** Waits for the visitor to press play; the page has four of these. */
function Clip({
  name,
  label,
  width = 1920,
  height,
}: {
  name: string;
  label: string;
  width?: number;
  height: number;
}) {
  return (
    <video
      src={`/lab/myplan/${name}.mp4`}
      poster={`/lab/myplan/${name}.jpg`}
      aria-label={label}
      width={width}
      height={height}
      className="h-auto w-full rounded-sm border border-neutral-200"
      controls
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

/** Ethan's original MyPlan case study, brought over from his Framer site. */
export function MyPlanCaseStudy() {
  return (
    <div className="flex w-full flex-col gap-section">
      <SectionBlock title="Overview">
        <Copy>
          <p>
            Decision makers in male-dominated industries use the Best Practices
            Framework (BPF) to foster workplaces that provide equal
            opportunities to women.{" "}
            <strong>
              However, they struggle to organize and distribute practices to
              their employees.
            </strong>{" "}
            I led strategy and design for MyPlan which gives business leaders a
            centralized space to share up-to-date practices relevant to their
            organization. Since 2023, over 20 initiatives were created using
            MyPlan which helped 68% of Engendering Industries partners promote
            women at the same rate as men.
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

      <Stage label="Empathize">
        <SectionBlock title="Business Problem">
          <Copy>
            <p>
              The BPF saw less than 400 views last year; a small fraction of
              the 98 organizations implementing the framework. I started
              speaking with business leaders and their employees to understand
              their struggles with adopting the BPF.
            </p>
          </Copy>
          <div className="flex w-full flex-col gap-4">
            {personas.map((persona) => (
              <PersonaCard key={persona.name} persona={persona} />
            ))}
          </div>
        </SectionBlock>
      </Stage>

      <SectionBlock title="Journey Map">
        <Copy>
          <p>
            I focused in on how business leaders use the BPF and found that
            getting practices to employees involved too much heavy lifting.
          </p>
        </Copy>
        <Steps steps={journey} />
        <Copy>
          <p>
            On top of that, employees had a hard time receiving PDFs and
            screenshots since most of their work involved being outdoors.
          </p>
        </Copy>
      </SectionBlock>

      <Stage label="User Problem">
        <SectionBlock title="Business leaders require resources to help them get selected practices to employees." />
      </Stage>

      <Stage label="Define">
        <SectionBlock title="Competitive Analysis">
          <Copy>
            <p>What shape will this feature take?</p>
          </Copy>
          <div className="flex w-full flex-col gap-group">
            <SubBlock title="Baseline">
              <Copy>
                <p>
                  I first looked at many existing digital frameworks (M3
                  Playbook) which follow a similar structure to the BPF but
                  offer little in personalization.
                </p>
              </Copy>
              <CaseImage
                src="/lab/myplan/m3-playbook.png"
                alt="Two pages of the M3 Playbook, a digital framework"
                width={2880}
                height={828}
              />
            </SubBlock>
            <SubBlock title="Big Picture & Plans">
              <Copy>
                <p>
                  Then, I remembered how I would create &quot;plans&quot; for
                  my college course schedule. This seemed most in-line with the
                  kind of plans being created with Best Practices.
                </p>
              </Copy>
              <CaseImage
                src="/lab/myplan/course-plans.png"
                alt="Four college course registration screens, with a Plans tab circled"
                width={2880}
                height={1346}
              />
            </SubBlock>
            <SubBlock title="Smaller details">
              <Copy>
                <p>
                  Each phase in the BPF has multiple practices, so I decided to
                  mirror a Product Management tool&apos;s stories and issues.
                </p>
              </Copy>
              <CaseImage
                src="/lab/myplan/stories-and-issues.png"
                alt="Issue lists and boards in a product management tool"
                width={2880}
                height={1718}
              />
            </SubBlock>
          </div>
        </SectionBlock>
      </Stage>

      <SectionBlock title="Suggested User Flow">
        <Copy>
          <p>
            As a team, we agreed upon an enhanced user flow that helps business
            leaders get practices to employees with minimal effort.
          </p>
        </Copy>
        <Steps steps={userFlow} />
      </SectionBlock>

      <Stage label="Objective">
        <SectionBlock title="How might we help business leaders organize and distribute a Best Practices plan?" />
      </Stage>

      <Stage label="Iteration">
        <SectionBlock title="Integrating throughout the Best Practices Framework">
          <SubBlock title="Cards vs. Tables">
            <Copy>
              <p>
                Practices needed to be updated to reflect the addition of
                MyPlan. I explored a check-boxed table approach and one where
                you add and remove cards. Although the table allows for
                sorting, it proved to be too complicated compared to adding and
                removing.
              </p>
            </Copy>
            <CaseImage
              src="/lab/myplan/cards-vs-table.png"
              alt="Onboarding practices as removable cards, then as two versions of a check-boxed table"
              className="max-w-measure"
              width={1744}
              height={2864}
            />
          </SubBlock>
        </SectionBlock>
      </Stage>

      <SectionBlock title="MyPlan Details">
        <Copy>
          <p>
            Most requests asked for the ability to still export their practices
            as a PDF, so the MyPlan screen went through multiple revisions to
            reflect functionality important to those who use the feature. I
            also added enhancements like &quot;return to phase&quot; and
            &quot;keep exploring&quot; to help users return to exploring
            practices while inside MyPlan.
          </p>
        </Copy>
        <CaseImage
          src="/lab/myplan/myplan-iterations.png"
          alt="Two MyPlan iterations with Keep Exploring, Return to Phase and Save as PDF"
          width={2560}
          height={1754}
        />
      </SectionBlock>

      <SectionBlock title="Cart Idea">
        <Copy>
          <p>
            One of the earlier concepts involved a sidebar cart that slid out
            for MyPlan. We eventually removed the idea as the pattern resembled
            a shopping cart too much and added confusion.
          </p>
        </Copy>
        <CaseImage
          src="/lab/myplan/cart-idea.png"
          alt="A practice page beside the same page with a Best Practices Framework Cart sidebar open"
          width={2678}
          height={892}
        />
      </SectionBlock>

      <Stage label="Testing">
        <SectionBlock title="Onboarding">
          <Copy>
            <p>
              After prototyping, the proof of concept went through a few rounds
              of user testing to ensure refined user journeys.
            </p>
            <p>
              One major flaw stuck out. Users found MyPlan intuitive, but they
              had difficulty starting from an empty plan. To use MyPlan
              effectively, we introduced the Rapid Assessment that takes first
              time users through a series of questions to pre-populate MyPlan
              for them.
            </p>
          </Copy>
          <div className="flex w-full flex-col gap-4">
            <CaseImage
              src="/lab/myplan/assessment-wireframes.png"
              alt="Two versions of an empty My Gender Equality Plan, one with a Take the Assessment Online button"
              width={2560}
              height={1762}
            />
            <ImagePair
              images={[
                {
                  src: "/lab/myplan/assessment-start.png",
                  alt: "Start page of the Gender Equality Rapid Organizational Assessment",
                },
                {
                  src: "/lab/myplan/assessment-question.png",
                  alt: "Assessment page with three Yes or No/Don't Know questions",
                },
              ]}
            />
          </div>
        </SectionBlock>
      </Stage>

      <SectionBlock title="Small Details">
        <SubBlock title="Adding to MyPlan from the Assessment">
          <Copy>
            <p>
              Early concepts of Onboarding Results had a &apos;suggested
              reading&apos; below answers to the assessment. Later, we
              incorporated the practices into the answers for a more
              streamlined appearance and added the ability to add all
              suggestions.
            </p>
          </Copy>
          <CaseImage
            src="/lab/myplan/assessment-suggestions.png"
            alt="Assessment answers with practices to add, beside the earlier Suggested Reading list"
            width={3910}
            height={1700}
          />
        </SubBlock>
      </SectionBlock>

      <Stage label="Launch">
        <SectionBlock title="My Plan">
          <Copy>
            <p>
              For developer handoff and product launch, I created a
              comprehensive and responsive high fidelity prototype.
            </p>
          </Copy>
          <div className="flex w-full flex-col gap-4">
            <Clip name="prototype" label="MyPlan prototype" width={1776} height={1080} />
            <ImagePair
              images={[
                {
                  src: "/lab/myplan/myplan-1.png",
                  alt: "My Gender Equality Plan with practices grouped by phase",
                },
                {
                  src: "/lab/myplan/myplan-2.png",
                  alt: "My Gender Equality Plan with a shorter list for one phase",
                },
              ]}
            />
          </div>
        </SectionBlock>
      </Stage>

      <SectionBlock title="Assessment">
        <Copy>
          <p>
            The length and result of the assessment was determined through
            usability testing where we found a comprehensive quiz and
            actionable results page made the most sense.
          </p>
        </Copy>
        <Clip name="assessment" label="Taking the assessment" height={1166} />
        <div className="flex w-full flex-col gap-group">
          <SubBlock title="Assessment in Progress">
            <ImagePair
              images={[
                {
                  src: "/lab/myplan/assessment-start.png",
                  alt: "Start page of the assessment",
                },
                {
                  src: "/lab/myplan/assessment-question.png",
                  alt: "Page 5 of 12 of the assessment",
                },
              ]}
            />
          </SubBlock>
          <SubBlock title="Assessment Results">
            <ImagePair
              images={[
                {
                  src: "/lab/myplan/results-1.png",
                  alt: "Completed assessment with a score of 49% and next steps",
                },
                {
                  src: "/lab/myplan/results-2.png",
                  alt: "Assessment answers with suggested practices to add to MyPlan",
                },
              ]}
            />
          </SubBlock>
        </div>
      </SectionBlock>

      <SectionBlock title="Practices are easily added and removed throughout the Framework">
        <Clip
          name="adding-practices"
          label="Adding and removing practices"
          height={1166}
        />
      </SectionBlock>

      <SectionBlock title="Style Guide">
        <Copy>
          <p>
            I compiled the BPF into a cohesive style and identity for the Best
            Practices Framework to be used in desktop, mobile, presentation,
            and other media.
          </p>
        </Copy>
        <CaseImage
          src="/lab/myplan/style-guide.png"
          alt="Style guide with typography, colors, icons, buttons and phase cards"
          width={2881}
          height={2049}
        />
      </SectionBlock>

      <SectionBlock title="Design System">
        <Copy>
          <p>
            The Best Practices Framework was added to Engendering
            Industries&apos; existing design system, which I also led. I was
            responsible for creating the overarching site&apos;s comprehensive
            and responsive design system. It involved 0-to-1 identity,
            designing styles for all template pages, and delegating tasks to
            graphic designers.
          </p>
        </Copy>
        <Clip
          name="design-system"
          label="Browsing the Engendering Industries design system"
          height={1022}
        />
      </SectionBlock>

      <SectionBlock title="Reflection">
        <Copy>
          <p>
            For my first major product release, I held the majority of
            responsibility for design. I realized understanding the BPF was
            crucial for change, and how important simply reading it and meeting
            with its authors can be. I learned when to be firm and confident
            while presenting to stakeholders, something that will continue
            throughout my career. I also learned to trust my coworkers; this
            MVP would not have been released without collaboration from other
            designers and members on my team.
          </p>
          <p>
            In 2024, we transformed the BPF into a product that re-imagines how
            leaders organize and share practices with employees. I received
            support and guidance from my Creative Director, CEO, Director of
            Project Management, and the entirety of the client&apos;s team. I
            took on many unfamiliar challenges in this project and am thankful
            for all the help I received!
          </p>
        </Copy>
      </SectionBlock>
    </div>
  );
}
