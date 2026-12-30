import { LabGrid } from "@/components/lab/lab-grid";
import { archiveItems, archiveMeta } from "@/lib/lab-data";
import { defaultShareImage, shareMetadata } from "@/lib/share-metadata";

/** Unlisted: nothing links here, and search engines are asked to leave it out. */
export const metadata = {
  ...shareMetadata({
    title: `${archiveMeta.title} — Ethan Watson`,
    description: "Older Lab projects.",
    ...defaultShareImage,
  }),
  robots: { index: false },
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
