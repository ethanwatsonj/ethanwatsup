"use client";

import Link from "next/link";

import { headerLinks } from "@/lib/site-data";

const navClass =
  "px-1 py-0.5 font-mono text-sm leading-[1.4] text-ink-soft transition-colors hover:text-ink active:text-ink";
const navStyle = { fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on' } as const;

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-page items-center justify-center px-4 pb-4 pt-6 desktop:px-pad desktop:pt-pad">
      <div className="flex items-center justify-center gap-6 rounded-full border border-neutral-200 bg-paper px-4 py-1.5">
        <Link href="/" className={`shrink-0 ${navClass}`} style={navStyle}>
          Ethan Watson
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-6">
          {headerLinks.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={navClass}
                style={navStyle}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={navClass}
                style={navStyle}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
