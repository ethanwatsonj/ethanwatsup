import type { Metadata } from "next";

import { CaseStudyPage } from "@/components/case-study/layout";
import { caseStudyComponents } from "@/components/case-study/mdx";
import Content from "@/content/admin-tools.mdx";

export const metadata: Metadata = {
  title: "Admin tools, pairing and analytics — Ethan Watson",
  description: "Designing admin tools for pairing and analytics.",
};

export default function AdminTools() {
  return (
    <CaseStudyPage>
      <Content components={caseStudyComponents} />
    </CaseStudyPage>
  );
}
