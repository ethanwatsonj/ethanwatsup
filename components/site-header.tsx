import Link from "next/link";

import { navLinks } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/10 bg-[color:var(--paper)]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-4 md:px-10">
        <Link href="/" className="text-sm font-semibold tracking-[0.22em] uppercase">
          Ethan Watson
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-3 text-sm text-black/70 md:gap-5">
          {navLinks.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-black"
              >
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href} className="transition hover:text-black">
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
