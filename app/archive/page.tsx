import { FramerPage } from "@/components/framer-page";
import { metadataForFramerFile } from "@/lib/framer-meta";

export const metadata = metadataForFramerFile("archive", "/archive");

export default function ArchivePage() {
  return <FramerPage fileName="archive" />;
}
