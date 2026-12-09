import type { Metadata } from "next";

import { GrabbitPage } from "@/components/grabbit/grabbit-page";

export const metadata: Metadata = {
  title: "Grabbit: Screen Capture, Annotator, and Organizer — Ethan Watson",
  description:
    "As the bar rises, so should your organization and communication with teammates.",
};

export default function Grabbit() {
  return <GrabbitPage />;
}
