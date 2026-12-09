import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-paper">
      <div className="flex w-full max-w-page flex-col items-center">
        <SiteHeader />
        <main className="w-full">{children}</main>
      </div>
      <SiteFooter />
    </div>
  );
}
