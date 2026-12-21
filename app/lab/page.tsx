import type { Metadata } from "next";

import { LabPage } from "@/components/lab/lab-page";
import { labMeta } from "@/lib/lab-data";

export const metadata: Metadata = {
  title: `${labMeta.title} — Ethan Watson`,
  description: "Lab experiments and notes.",
};

export default function Lab() {
  return <LabPage />;
}
