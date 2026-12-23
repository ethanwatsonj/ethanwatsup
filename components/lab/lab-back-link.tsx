"use client";

import { ArrowLeftIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import type { CSSProperties } from "react";

const backLinkClass =
  "inline-flex items-center gap-1.5 self-start font-mono text-sm leading-[1.4] text-ink-soft transition-colors hover:text-ink";

export function LabBackLink({
  href,
  style,
}: {
  href: string;
  style?: CSSProperties;
}) {
  return (
    <Link href={href} className={backLinkClass} style={style}>
      <ArrowLeftIcon aria-hidden width={15} height={15} />
      back to lab
    </Link>
  );
}
