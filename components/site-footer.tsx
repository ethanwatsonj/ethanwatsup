import { footerLinks } from "@/lib/site-data";

const linkClass =
  "px-1 py-0.5 font-mono text-caption text-foreground transition-colors hover:text-muted-foreground";

export function SiteFooter() {
  return (
    <footer className="relative flex w-full justify-center">
      <nav
        aria-label="Footer"
        className="flex w-full flex-col items-start justify-start gap-3 p-5 tablet:flex-row tablet:flex-wrap tablet:items-center tablet:gap-6"
      >
        {footerLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            className={linkClass}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
