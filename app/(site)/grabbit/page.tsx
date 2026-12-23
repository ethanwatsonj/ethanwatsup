import { GrabbitPage } from "@/components/grabbit/grabbit-page";
import { shareMetadata } from "@/lib/share-metadata";

export const metadata = shareMetadata({
  title: "Grabbit: Screen Capture, Annotator, and Organizer — Ethan Watson",
  description:
    "As the bar rises, so should your organization and communication with teammates.",
  image: "/og/grabbit.png",
  imageAlt: "Grabbit window with captures grouped by project beside an open screenshot",
});

export default function Grabbit() {
  return <GrabbitPage />;
}
