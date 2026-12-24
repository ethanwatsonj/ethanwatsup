import { CaseStudyPage } from "@/components/case-study/layout";
import { caseStudyComponents } from "@/components/case-study/mdx";
import Content from "@/content/knowt-streaks.mdx";
import { shareMetadata } from "@/lib/share-metadata";

export const metadata = shareMetadata({
  title: "Knowt Streaks — Ethan Watson",
  description:
    "Knowt was growing by 20,000 users each month, but many weren't staying after the first week. I worked directly with the CEO to design Knowt Streaks: a 0-to-1 feature that motivates learners to develop consistent study habits.",
  image: "/og/knowt-streaks.png",
  imageAlt: "Knowt Streaks screens for home, streak progress, and goals",
});

export default function KnowtStreaks() {
  return (
    <CaseStudyPage>
      <Content components={caseStudyComponents} />
    </CaseStudyPage>
  );
}
