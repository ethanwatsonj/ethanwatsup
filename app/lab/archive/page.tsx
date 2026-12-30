import type { Metadata } from "next";

import { LabGrid } from "@/components/lab/lab-grid";
import { archiveItems, archiveMeta } from "@/lib/lab-data";

export const metadata: Metadata = {
  title: `${archiveMeta.title} — Ethan Watson`,
  description: "Older Lab projects.",
};

export default function Archive() {
  return (
    <main className="flex w-full max-w-case flex-col gap-8 px-5 pb-16 pt-6 tablet:gap-10 tablet:px-10 tablet:pt-8 desktop:pb-20 desktop:pt-10">
      <h1 className="w-full text-start font-sans text-title text-foreground">
        {archiveMeta.title}
      </h1>
      <LabGrid items={archiveItems} />
    </main>
  );
}
