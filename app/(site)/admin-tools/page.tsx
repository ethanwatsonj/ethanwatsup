import type { Metadata } from "next";

import { AdminToolsPage } from "@/components/admin-tools/admin-tools-page";

export const metadata: Metadata = {
  title: "Admin tools, pairing and analytics — Ethan Watson",
  description: "Designing admin tools for pairing and analytics.",
};

export default function AdminTools() {
  return <AdminToolsPage />;
}
