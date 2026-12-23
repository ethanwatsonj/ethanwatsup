import type { Metadata } from "next";

import { KnowtStreaksPage } from "@/components/knowt-streaks/knowt-streaks-page";
import { knowtStreaksMeta } from "@/lib/knowt-streaks-data";

export const metadata: Metadata = {
  title: `${knowtStreaksMeta.title} — Ethan Watson`,
  description: knowtStreaksMeta.summary,
};

export default function KnowtStreaks() {
  return <KnowtStreaksPage />;
}
