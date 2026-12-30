import { LabPage } from "@/components/lab/lab-page";
import { labMeta } from "@/lib/lab-data";
import { defaultShareImage, shareMetadata } from "@/lib/share-metadata";

export const metadata = shareMetadata({
  title: `${labMeta.title} — Ethan Watson`,
  description: "Lab experiments and notes.",
  ...defaultShareImage,
});

export default function Lab() {
  return <LabPage />;
}
