import { AiReaderPage } from "@/components/ai-reader/ai-reader-page";
import { shareMetadata } from "@/lib/share-metadata";

export const metadata = shareMetadata({
  title: "AI Reader in Smartbook — Ethan Watson",
  description:
    "Boosting student engagement by 2.1x with a gen-AI learning tool during homework — design for AI Reader in Smartbook.",
  image: "/og/ai-reader.png",
  imageAlt: "AI Reader explaining a selected passage beside a Smartbook chapter",
});

export default function AiReader() {
  return <AiReaderPage />;
}
