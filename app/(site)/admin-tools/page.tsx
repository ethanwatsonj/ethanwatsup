import { CaseStudyPage } from "@/components/case-study/layout";
import { caseStudyComponents } from "@/components/case-study/mdx";
import Content from "@/content/admin-tools.mdx";
import { shareMetadata } from "@/lib/share-metadata";

export const metadata = shareMetadata({
  title: "Admin tools, pairing and analytics — Ethan Watson",
  description: "Designing admin tools for pairing and analytics.",
  image: "/og/admin-tools.jpg",
  imageAlt: "AXIS course list with courses selected to pair",
});

export default function AdminTools() {
  return (
    <CaseStudyPage>
      <Content components={caseStudyComponents} />
    </CaseStudyPage>
  );
}
