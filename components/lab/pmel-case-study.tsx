import type { ReactNode } from "react";

import { CaseImage } from "@/components/assignment-manager/media";
import { SectionBlock } from "@/components/section-block";

const measure = "w-full max-w-measure";
const prose = "font-sans text-prose font-normal text-pretty text-ink-soft";

/** One or more paragraphs or lists at reading width. */
function Copy({ children }: { children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-4 ${prose} ${measure}`}>{children}</div>
  );
}

/** A smaller heading inside a section, with its text pulled in close. */
function SubBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col *:not-first:mt-visual [&>h3+.max-w-measure]:mt-tight">
      <h3 className="w-full max-w-headline font-sans text-subheading text-balance text-ink">
        {title}
      </h3>
      {children}
    </div>
  );
}

/** Ethan's original PMEL case study, brought over from his Framer site. */
export function PmelCaseStudy() {
  return (
    <div className="flex w-full flex-col gap-section">
      <SectionBlock title="Overview">
        <Copy>
          <p>
            The Pacific Marine Environment Laboratory (PMEL) is a research
            institution focused on the Pacific Ocean and its interactions with
            the atmosphere. Their website is a hub for higher education and
            public information about oceanography and environmental science. As
            the lead designer, I ran discovery sessions, gathered meaningful
            observations from user interviews, and created a refreshed web
            experience for their site.
          </p>
        </Copy>
      </SectionBlock>

      <SectionBlock title="Impact">
        <Copy>
          <p>
            We identified and resolved users&apos; main complaint of not being
            able to connect with researchers and their work.
          </p>
          <p>
            The site became more intuitive to navigate and reflects more
            accurately the company&apos;s mission and values. We involved high
            school students and employees throughout the design process,
            allowing them to have a direct hand in the redesign of the site.
            This research and design project was handed off to PMEL developers
            to be released in 2024.
          </p>
        </Copy>
      </SectionBlock>

      <SectionBlock title="The Problem">
        <Copy>
          <p>
            During discovery, we identified most of the problems through Card
            Sorting activities, Usability Interviews, and requirement
            gathering.
          </p>
        </Copy>
        <div className="grid w-full gap-x-10 gap-y-visual tablet:grid-cols-2">
          <SubBlock title="Researchers Needed Highlighting">
            <Copy>
              <p>
                The majority of people came to the site to look up researchers
                and publications. We found that the site never connected
                researchers to their publications.
              </p>
            </Copy>
          </SubBlock>
          <SubBlock title="Navigation Not User-Centered">
            <Copy>
              <p>
                Site structure was categorized by internal organization,{" "}
                <strong>not</strong> how users mentally grouped the pages.
              </p>
            </Copy>
          </SubBlock>
          <SubBlock title="Hidden Information">
            <Copy>
              <p>
                Research Lab Groups&apos; data, images, and pages were hidden
                within a navigation menu that repopulated the main menu, making
                it impossible to go up and down levels of navigation.
              </p>
            </Copy>
          </SubBlock>
          <SubBlock title="Client Wanted a UI Refresh">
            <Copy>
              <p>
                While keeping in line with their parent organization’s styling,
                NOAA/OAR, the client wanted the site to represent the high
                caliber research that was happening at PMEL.
              </p>
            </Copy>
          </SubBlock>
        </div>
        <CaseImage
          src="/lab/pmel/previous-site.jpg"
          alt="The previous PMEL homepage with a long Research dropdown open over a photo of a buoy"
          width={2400}
          height={1544}
        />
      </SectionBlock>

      <SectionBlock title="Goals">
        <Copy>
          <p>
            We planned to refresh the experience &amp; style of the site to
            match client expectations while bolstering PMEL as a premier
            research laboratory. By highlighting researchers, using a
            navigation system that users understand, and designing a brand that
            is exciting and professional, we will have resolved the issues that
            we discovered with the site during the discovery phase.
          </p>
        </Copy>
      </SectionBlock>

      <SectionBlock title="Design Solutions">
        <div className="flex w-full flex-col gap-section">
          <SubBlock title="Highlighting Researchers and Their Publications">
            <Copy>
              <p>
                During discovery, we learned that users primarily visit the
                site to learn more about certain researchers and the work they
                are publishing. Sometimes they wanted to find contact
                information, too.
              </p>
              <p>To support this, we</p>
              <ul className="list-disc pl-6">
                <li>pushed publications to be a main focus on the homepage</li>
                <li>made publications link to their respective researchers</li>
                <li>listed publication and articles on researcher pages</li>
              </ul>
              <p>
                that way, users could cyclically browse through researchers and
                their publications.
              </p>
            </Copy>
            <CaseImage
              src="/lab/pmel/publications-and-researchers.jpg"
              alt="The redesigned home, publication and researcher pages side by side"
              width={2400}
              height={1003}
            />
          </SubBlock>

          <SubBlock title="Categorizing a Navigation Menu for Users">
            <Copy>
              <p>
                Navigation was categorized by the{" "}
                <strong>internal structure of the groups</strong> and{" "}
                <strong>document type</strong>. That means labs were in one
                dropdown, while their publications and parts of their data
                visualizations were in a separate dropdown.
              </p>
              <p>
                To fix this, we changed navigation menus to follow users and
                how they categorize by <strong>topic</strong>. Now, research
                groups own their data, images, and publications rather than a
                separate entity. We also included topics on the right that
                users frequently visit.
              </p>
            </Copy>
            <CaseImage
              src="/lab/pmel/navigation.jpg"
              alt="The new Our Research menu, grouped into Climate and Weather, Ocean, Technology, Regions and Publication"
              width={2400}
              height={1544}
            />
          </SubBlock>

          <SubBlock title="Designing a Brand that is Exciting and Professional">
            <Copy>
              <p>
                During the refresh of the site, we needed to design the site
                with its parent organizations guidelines in mind while giving
                the site its own distinct flavor. We decided on taking
                inspiration from science museums, science journal sites, and
                MIT.
              </p>
              <p>
                Another key aspect was the need to minimize image importance
                and focus on content. While it would be nice to have large,
                captivating images, images were limited for PMEL since most
                would be of low image quality. This worked hand in hand,
                however, since we wanted to focus on researchers and their
                written works, articles, and news.
              </p>
            </Copy>
            <CaseImage
              src="/lab/pmel/brand.jpg"
              alt="The PMEL style guide with its blue palette, headings, icons, buttons and profile components"
              width={2400}
              height={1350}
            />
          </SubBlock>
        </div>
      </SectionBlock>

      <SectionBlock title="Reflection">
        <Copy>
          <p>My key takeaways were:</p>
          <ul className="list-disc pl-6">
            <li>A strong project plan leads to a successful execution.</li>
            <li>Working LEAN doesn’t mean UXR has to disappear!</li>
          </ul>
          <p>
            The hardest part about this project was planning. The timeline went
            by quickly and I had other projects occurring in tandem. Making
            sure that meetings were productive, the right meetings were
            scheduled, and making sure requirement gathering and approvals
            happened swiftly took careful planning on myself and my team to
            successfully wrap this project up.
          </p>
        </Copy>
      </SectionBlock>
    </div>
  );
}
