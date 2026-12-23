"use client";

import { ArrowLeftIcon } from "@radix-ui/react-icons";
import Link from "next/link";

const backLinkClass =
  "inline-flex items-center gap-1.5 self-start font-mono text-nav text-ink-soft transition-colors hover:text-ink";

export function LabBackLink({ href }: { href: string }) {
  return (
    <Link href={href} className={backLinkClass}>
      <ArrowLeftIcon aria-hidden width={15} height={15} />
      back to lab
    </Link>
  );
}
