import Link from "next/link";
import type { ReactNode } from "react";

/** The site's text link. Links to other websites open in a new tab. */
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      {...(href.startsWith("http")
        ? { target: "_blank", rel: "noreferrer" }
        : {})}
      className="inline-flex shrink-0 items-center justify-center font-sans text-body text-blue-500 underline"
    >
      {children}
    </Link>
  );
}
