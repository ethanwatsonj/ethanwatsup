import type { Metadata } from "next";

import { AiReaderPage } from "@/components/ai-reader/ai-reader-page";

export const metadata: Metadata = {
  title: "AI Reader in Smartbook — Ethan Watson",
  description:
    "Boosting student engagement by 2.1x with a gen-AI learning tool during homework — design for AI Reader in Smartbook.",
};

export default function AiReader() {
  return <AiReaderPage />;
}
