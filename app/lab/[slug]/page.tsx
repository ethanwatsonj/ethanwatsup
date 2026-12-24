import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import type { ComponentType } from "react";

import { LabItemPage } from "@/components/lab/lab-item-page";
import { MyPlanCaseStudy } from "@/components/lab/myplan-case-study";
import { PmelCaseStudy } from "@/components/lab/pmel-case-study";
import {
  getLabItem,
  labPageItems,
} from "@/lib/lab-data";

/** Lab items with a longer write-up under their image. */
const caseStudies: Record<string, ComponentType | undefined> = {
  pmel: PmelCaseStudy,
  "usaid-myplan": MyPlanCaseStudy,
};

export function generateStaticParams() {
  return labPageItems().map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getLabItem(slug);

  if (!item) {
    return { title: "Lab — Ethan Watson" };
  }

  return {
    title: `${item.title} — Ethan Watson`,
    description: item.body ?? item.title,
  };
}

export default async function LabItem({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getLabItem(slug);

  if (!item) notFound();
  if (item.href) redirect(item.href);

  const CaseStudy = caseStudies[item.id];

  return (
    <LabItemPage item={item}>{CaseStudy ? <CaseStudy /> : null}</LabItemPage>
  );
}
