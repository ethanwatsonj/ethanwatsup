import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-background">
      <div className="flex w-full max-w-page flex-col items-center">
        <main className="w-full">{children}</main>
      </div>
      <SiteFooter />
    </div>
  );
}
