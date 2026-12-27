import type { ReactNode } from "react";

import { LabHeader } from "@/components/lab/lab-header";
import { SiteFooter } from "@/components/site-footer";

export default function LabLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-background">
      <LabHeader />
      <div className="flex w-full flex-1 flex-col items-center">{children}</div>
      <SiteFooter />
    </div>
  );
}
