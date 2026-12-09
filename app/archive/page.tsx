import type { Metadata } from "next";

import { ArchivePage } from "@/components/archive/archive-page";

export const metadata: Metadata = {
  title: "Archive — Ethan Watson",
  description: "Archived projects and explorations by Ethan Watson.",
};

export default function Page() {
  return <ArchivePage />;
}
