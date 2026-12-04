import Link from "next/link";

import { navLinks, socialLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr,1fr,1fr] md:px-10">
        <div className="space-y-3">
          <h2 className="font-serif text-2xl tracking-tight text-balance">
            Thanks for stopping by, let&apos;s chit-chat!
          </h2>
          <p className="text-sm text-black/60">Last updated September 2026, by Ethan Watson</p>
        </div>
        <div className="space-y-3">
          <p className="text-xs font-semibold tracking-[0.2em] text-black/50 uppercase">
            Navigation
          </p>
          <div className="flex flex-col gap-2 text-sm text-black/70">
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
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-xs font-semibold tracking-[0.2em] text-black/50 uppercase">Connect</p>
          <div className="flex flex-col gap-2 text-sm text-black/70">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="transition hover:text-black"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
