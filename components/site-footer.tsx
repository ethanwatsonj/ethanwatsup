import { footerLinks } from "@/lib/site-data";

const linkClass =
  "px-1 py-0.5 font-mono text-sm leading-[1.4] text-ink transition-colors hover:text-ink-soft";
const linkStyle = { fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on' } as const;

export function SiteFooter() {
  return (
    <footer className="flex w-full justify-center bg-neutral-100">
      <nav
        aria-label="Footer"
        className="flex w-full max-w-page flex-col items-start justify-start gap-3 p-5 tablet:flex-row tablet:flex-wrap tablet:items-center tablet:gap-6"
      >
        {footerLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            className={linkClass}
            style={linkStyle}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
