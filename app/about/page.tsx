import type { Metadata } from "next";

import { AboutPage } from "@/components/about/about-page";
import { aboutMeta } from "@/lib/about-data";

export const metadata: Metadata = {
  title: aboutMeta.title,
  description: aboutMeta.description,
};

export default function About() {
  return <AboutPage />;
}
