import type { Metadata } from "next";

import { AboutPage } from "@/components/about/about-page";

export const metadata: Metadata = {
  title: "About — Ethan Watson",
  description: "A pragmatic-yet-playful product designer and systems thinker.",
};

export default function About() {
  return <AboutPage />;
}
