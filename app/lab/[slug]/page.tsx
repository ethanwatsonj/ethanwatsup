import type { MDXContent } from "mdx/types";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { LabWriteUp } from "@/components/case-study/layout";
import { labWriteUpComponents } from "@/components/case-study/mdx";
import { LabItemPage } from "@/components/lab/lab-item-page";
import { MusicPlayer } from "@/components/lab/music-player";
import { GrabbitMobileHero } from "@/components/lab/phone-screens";
import Faire from "@/content/lab/faire.mdx";
import GrabbitMobile from "@/content/lab/grabbit-mobile.mdx";
import PaperPeople from "@/content/lab/paper-people.mdx";
import Pmel from "@/content/lab/pmel.mdx";
import MyPlan from "@/content/lab/usaid-myplan.mdx";
import {
  getLabItem,
  labPageItems,
} from "@/lib/lab-data";
import { defaultShareImage, shareMetadata } from "@/lib/share-metadata";

/** Lab items with a longer write-up under their image. */
const writeUps: Record<string, MDXContent | undefined> = {
  faire: Faire,
  "grabbit-mobile": GrabbitMobile,
  "paper-people": PaperPeople,
  pmel: Pmel,
  "usaid-myplan": MyPlan,
};

/** Lab items that show something of their own in place of an image or video. */
const media: Record<string, ReactNode | undefined> = {
  "grabbit-mobile": <GrabbitMobileHero />,
  music: <MusicPlayer />,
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

  return shareMetadata({
    title: `${item.title} — Ethan Watson`,
    description: item.body ?? item.title,
    ...(item.shareImage
      ? { image: item.shareImage, imageAlt: item.imageAlt ?? item.title }
      : defaultShareImage),
  });
}

export default async function LabItem({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getLabItem(slug);

  if (!item) redirect("/lab");
  if (item.href) redirect(item.href);

  const WriteUp = writeUps[item.id];

  return (
    <LabItemPage
      item={item}
      media={media[item.id]}
    >
      {WriteUp ? (
        <LabWriteUp>
          <WriteUp components={labWriteUpComponents} />
        </LabWriteUp>
      ) : null}
    </LabItemPage>
  );
}
