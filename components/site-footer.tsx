import Link from "next/link";

import { navLinks, socialLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="flex w-full justify-center bg-neutral-100">
      <div className="flex w-full max-w-page flex-col gap-6 px-pad py-10 max-tablet:px-pad-sm tablet:flex-row tablet:items-start">
        <div className="flex min-w-0 flex-[3] flex-col justify-between gap-6 self-stretch">
          <h2 className="max-w-[28ch] font-sans text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-ink-footer">
            <span className="tablet:hidden">
              Thanks for stopping by,
              <br />
              let&apos;s chit-chat!
            </span>
            <span className="hidden tablet:inline">
              Thanks for stopping by, let&apos;s chit-chat!
            </span>
          </h2>
          <p
            className="font-mono text-sm leading-[1.4] text-ink-muted"
            style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on' }}
          >
            <span className="tablet:hidden">
              <Link href="/" className="text-ink-muted transition-colors hover:text-ink">
                ※{" "}
              </Link>
              Last updated September 2026
            </span>
            <span className="hidden tablet:inline">
              Last updated September 2026, by Ethan Watson
            </span>
          </p>
        </div>

        <div className="flex w-full flex-none flex-col gap-6 tablet:w-auto tablet:flex-row tablet:gap-8">
          <div className="flex w-full flex-col items-start gap-2 tablet:w-min">
            <p className="font-sans text-base font-semibold leading-[1.3] tracking-[0.02em] text-ink-footer">
              Navigation
            </p>
            <div className="flex flex-row flex-wrap items-center gap-x-4 gap-y-2 tablet:flex-col tablet:items-start tablet:gap-2">
              {navLinks.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-sm text-ink transition-colors hover:text-ink-soft"
                    style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on' }}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="font-mono text-sm text-ink transition-colors hover:text-ink-soft"
                    style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on' }}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-2 tablet:w-min">
            <p className="font-sans text-base font-semibold leading-[1.3] tracking-[0.02em] text-ink-footer">
              Connect
            </p>
            <div className="flex flex-row flex-wrap items-center gap-x-4 gap-y-2 tablet:flex-col tablet:items-start tablet:gap-2">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="font-mono text-sm text-ink transition-colors hover:text-ink-soft"
                  style={{ fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on' }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
