import { CaseStudyPage } from "@/components/case-study/layout";
import { caseStudyComponents } from "@/components/case-study/mdx";
import Content from "@/content/assignment-manager.mdx";
import { shareMetadata } from "@/lib/share-metadata";

export const metadata = shareMetadata({
  title: "SIMnet Assignment Manager — Ethan Watson",
  description:
    "Increasing retention for 40K+ instructors managing 6M+ student assignments through a redesigned Assignment Manager.",
  image: "/og/assignment-manager.png",
  imageAlt: "SIMnet Assignment Manager organizing assignments into folders",
});

export default function AssignmentManager() {
  return (
    <CaseStudyPage>
      <Content components={caseStudyComponents} />
    </CaseStudyPage>
  );
}
