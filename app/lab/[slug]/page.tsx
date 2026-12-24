import type { MDXContent } from "mdx/types";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { LabWriteUp } from "@/components/case-study/layout";
import { labWriteUpComponents } from "@/components/case-study/mdx";
import { LabItemPage } from "@/components/lab/lab-item-page";
import { MusicPlayer } from "@/components/lab/music-player";
import Faire from "@/content/lab/faire.mdx";
import PaperPeople from "@/content/lab/paper-people.mdx";
import Pmel from "@/content/lab/pmel.mdx";
import MyPlan from "@/content/lab/usaid-myplan.mdx";
import {
  getLabItem,
  labPageItems,
} from "@/lib/lab-data";

/** Lab items with a longer write-up under their image. */
const writeUps: Record<string, MDXContent | undefined> = {
  faire: Faire,
  "paper-people": PaperPeople,
  pmel: Pmel,
  "usaid-myplan": MyPlan,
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

  const WriteUp = writeUps[item.id];

  return (
    <LabItemPage
      item={item}
      media={item.id === "music" ? <MusicPlayer /> : undefined}
    >
      {WriteUp ? (
        <LabWriteUp>
          <WriteUp components={labWriteUpComponents} />
        </LabWriteUp>
      ) : null}
    </LabItemPage>
  );
}
