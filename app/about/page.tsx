import { FramerPage } from "@/components/framer-page";
import { metadataForFramerFile } from "@/lib/framer-meta";

export const metadata = metadataForFramerFile("about", "/about");

export default function AboutPage() {
  return <FramerPage fileName="about" />;
}
