import { FramerPage } from "@/components/framer-page";
import { metadataForFramerFile } from "@/lib/framer-meta";

export const metadata = metadataForFramerFile("writing", "/writing");

export default function WritingPage() {
  return <FramerPage fileName="writing" />;
}
