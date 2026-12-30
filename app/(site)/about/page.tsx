import { AboutPage } from "@/components/about/about-page";
import { shareMetadata } from "@/lib/share-metadata";

export const metadata = shareMetadata({
  title: "About — Ethan Watson",
  description: "A pragmatic-yet-playful product designer and systems thinker.",
  image: "/og/about.jpg",
  imageAlt: "Portrait of Ethan Watson",
});

export default function About() {
  return <AboutPage />;
}
