import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import type { ComponentType } from "react";

import { FaireCaseStudy } from "@/components/lab/faire-case-study";
import { LabItemPage } from "@/components/lab/lab-item-page";
import { MusicPlayer } from "@/components/lab/music-player";
import { MyPlanCaseStudy } from "@/components/lab/myplan-case-study";
import { PaperPeopleCaseStudy } from "@/components/lab/paper-people-case-study";
import { PmelCaseStudy } from "@/components/lab/pmel-case-study";
import {
  getLabItem,
  labPageItems,
} from "@/lib/lab-data";

/** Lab items with a longer write-up under their image. */
const caseStudies: Record<string, ComponentType | undefined> = {
  faire: FaireCaseStudy,
  "paper-people": PaperPeopleCaseStudy,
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
    <LabItemPage
      item={item}
      media={item.id === "music" ? <MusicPlayer /> : undefined}
    >
      {CaseStudy ? <CaseStudy /> : null}
    </LabItemPage>
  );
}
