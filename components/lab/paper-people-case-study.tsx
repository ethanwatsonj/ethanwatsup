import { CaseImage } from "@/components/assignment-manager/media";
import { Copy } from "@/components/lab/write-up";
import { SectionBlock } from "@/components/section-block";

const zinePages = Array.from({ length: 24 }, (_, index) => index + 1);

/** Ethan's original Paper People case study, brought over from his Framer site. */
export function PaperPeopleCaseStudy() {
  return (
    <div className="flex w-full flex-col gap-section">
      <CaseImage
        src="/lab/paper-people/exhibition.jpg"
        alt="The three designers at their booth, behind a table of colorful activity cards"
        width={2016}
        height={1512}
      />

      <SectionBlock title="Overview">
        <Copy>
          <p>
            I designed an interactive learning booth along with two other
            designers (fun fact, we became roommates soon after!) for my senior
            capstone. We all shared a similar deep interest in typography, so
            we decided to create typographic marks and present them to around
            100 professional designers and students. While my two teammates
            focused on the research behind creating symbols, I was responsible
            for creating the experience and identity of our project.
          </p>
        </Copy>
      </SectionBlock>

      <SectionBlock title="How can we get a community to teach themselves?">
        <Copy>
          <p>
            That was the big question. Design education should inherently be
            experiential and collaborative. So, we wanted to create an
            interactive activity where participants learn about typographic
            forms from each other. We decided on{" "}
            <strong>activity cards</strong>.
          </p>
          <p>
            Originally, we planned to use pinned-up folded activity cards. The
            front provided a surface for the participant to draw their mark and
            the back had a quote relating to the emotion. However, after some
            user testing, we concluded that most people found this layout
            confusing. Our final iteration uses a polaroid shape format to lay
            out the individual activity. Polaroids are symbolic of community
            and familiarity. This format allowed participants to quickly
            complete and compare marks with each other.
          </p>
        </Copy>
        <CaseImage
          src="/lab/paper-people/activity-card-layouts.png"
          alt="Activity card layouts: vertical and horizontal folding cards, a wall board, and the final polaroid card"
          width={1392}
          height={743}
        />
        <CaseImage
          src="/lab/paper-people/activity-cards.png"
          alt="Fronts and backs of the final cards, with the emotions Silly, Jealousy, Fragile and Numb"
          width={1392}
          height={743}
        />
        <Copy>
          <p>
            Initially, we wanted participants to finger paint their marks.
            However, the thick paint proved to be too messy and not legible.
            After several more prototypes, we discovered that the roller pen on
            card stock created the best-looking result, especially on a gesso
            surface.
          </p>
        </Copy>
        <CaseImage
          src="/lab/paper-people/finished-marks.jpg"
          alt="Eighteen finished cards with marks that participants drew in white"
          width={1392}
          height={743}
        />
      </SectionBlock>

      <SectionBlock title="Identity">
        <Copy>
          <p>
            To tie our presentation materials together, I created an identity
            that drew people to our exhibition, kept them engaged, and
            explained our project: let&apos;s make typography fun.
          </p>
          <p>Halfway through our project, our exhibition looked like this:</p>
        </Copy>
        <CaseImage
          src="/lab/paper-people/first-exhibition.jpg"
          alt="The team beside their earlier exhibition of black posters"
          width={1392}
          height={743}
        />
        <Copy>
          <p>
            At the exhibition, one group shined above the others. Their project
            was about toys, and heavily inspired our final identity. We then
            pursued a brighter, more fun way to show our creativity and the kid
            side of the project.
          </p>
        </Copy>
        <CaseImage
          src="/lab/paper-people/color-palette.png"
          alt="The Paper block logo above eight color blocks, each named after an emotion"
          width={1392}
          height={714}
        />
        <Copy>
          <p>
            The square blocks are inspired by pre-school ABC blocks. These wood
            blocks are often used to teach basic letter shapes to children.
            This was fitting for a project that introduces typography.
          </p>
          <p>
            In addition, the blocks innately create a modular design system. We
            used these blocks for holding content, creating patterns, and
            building punctuation marks.
          </p>
          <p>
            Our color palette is based on the six emotional categories we
            explored. We placed greater emphasis on specific colors by using
            different values. For example, heavy emotions are red, and yellow
            represents lighter emotions.
          </p>
        </Copy>
      </SectionBlock>

      <SectionBlock title="Mini-zine">
        <Copy>
          <p>
            The mini-zine was our solution to letting designers take the
            project home with them to remember.
          </p>
        </Copy>
        <div className="grid w-full grid-cols-2 gap-3 tablet:grid-cols-4 tablet:gap-4">
          {zinePages.map((page) => (
            <CaseImage
              key={page}
              src={`/lab/paper-people/zine-${String(page).padStart(2, "0")}.png`}
              alt={`Mini-zine, page ${page} of ${zinePages.length}`}
              width={1378}
              height={2048}
              sizes="(min-width: 1000px) 270px, (min-width: 810px) 25vw, 50vw"
            />
          ))}
        </div>
      </SectionBlock>
    </div>
  );
}
