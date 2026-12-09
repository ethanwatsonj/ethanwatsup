import type { Metadata } from "next";

import { AssignmentManagerPage } from "@/components/assignment-manager/assignment-manager-page";

export const metadata: Metadata = {
  title: "SIMnet Assignment Manager — Ethan Watson",
  description:
    "Increasing retention for 40K+ instructors managing 6M+ student assignments through a redesigned Assignment Manager.",
};

export default function AssignmentManager() {
  return <AssignmentManagerPage />;
}
