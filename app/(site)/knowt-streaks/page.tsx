import { KnowtStreaksPage } from "@/components/knowt-streaks/knowt-streaks-page";
import { knowtStreaksMeta } from "@/lib/knowt-streaks-data";
import { shareMetadata } from "@/lib/share-metadata";

export const metadata = shareMetadata({
  title: `${knowtStreaksMeta.title} — Ethan Watson`,
  description: knowtStreaksMeta.summary,
  image: "/og/knowt-streaks.png",
  imageAlt: knowtStreaksMeta.heroAlt,
});

export default function KnowtStreaks() {
  return <KnowtStreaksPage />;
}
