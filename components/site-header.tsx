"use client";

import { usePathname } from "next/navigation";

import { HeaderTrail } from "@/components/header-trail";
import { caseStudyFromPath } from "@/lib/site-data";

export function SiteHeader() {
  const caseStudy = caseStudyFromPath(usePathname()) ?? null;

  return (
    <header className="relative z-10 flex w-full items-center justify-start p-5">
      <HeaderTrail trail={caseStudy} />
    </header>
  );
}
