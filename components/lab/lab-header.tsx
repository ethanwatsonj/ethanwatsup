"use client";

import { usePathname } from "next/navigation";

import { HeaderTrail } from "@/components/header-trail";
import { getLabItem } from "@/lib/lab-data";

function labSlugFromPath(pathname: string) {
  if (!pathname.startsWith("/lab/")) return null;
  const slug = pathname.slice("/lab/".length);
  if (!slug || slug.includes("/")) return null;
  return slug;
}

export function LabHeader() {
  const slug = labSlugFromPath(usePathname());
  const item = slug ? getLabItem(slug) : undefined;
  const trail =
    item && !item.href ? { title: item.title, href: `/lab/${item.id}` } : null;

  return (
    <header className="relative z-10 flex w-full items-center p-5">
      <HeaderTrail trail={trail} />
    </header>
  );
}
