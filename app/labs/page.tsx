import { FramerPage } from "@/components/framer-page";
import { metadataForFramerFile } from "@/lib/framer-meta";

export const metadata = metadataForFramerFile("labs", "/labs");

export default function LabsPage() {
  return <FramerPage fileName="labs" />;
}
