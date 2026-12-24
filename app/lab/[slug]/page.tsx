import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { LabItemPage } from "@/components/lab/lab-item-page";
import { PmelCaseStudy } from "@/components/lab/pmel-case-study";
import {
  getLabItem,
  labPageItems,
} from "@/lib/lab-data";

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

  return (
    <LabItemPage item={item}>
      {item.id === "pmel" ? <PmelCaseStudy /> : null}
    </LabItemPage>
  );
}
