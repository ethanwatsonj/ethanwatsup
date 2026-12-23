"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { caseStudyFromPath, headerLinks } from "@/lib/site-data";

const navClass =
  "px-1 py-0.5 font-mono text-sm leading-[1.4] text-ink-soft transition-colors hover:text-ink active:text-ink";
const navStyle = {
  fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on',
} as const;
const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

function RollSlot({
  showAlt,
  primary,
  alt,
  delayMs = 0,
  animate,
}: {
  showAlt: boolean;
  primary: ReactNode;
  alt: ReactNode;
  delayMs?: number;
  animate: boolean;
}) {
  const primaryMeasure = useRef<HTMLDivElement>(null);
  const altMeasure = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>();

  useLayoutEffect(() => {
    const node = showAlt ? altMeasure.current : primaryMeasure.current;
    setWidth(node ? Math.ceil(node.getBoundingClientRect().width) : 0);
  }, [showAlt, primary, alt]);

  const motion = animate
    ? `transform 700ms ${ease} ${delayMs}ms`
    : undefined;
  const widthMotion = animate
    ? `width 700ms ${ease} ${delayMs}ms`
    : undefined;

  return (
    <div
      className="relative h-[1.4em] overflow-hidden"
      style={{ width, transition: widthMotion }}
    >
      <div
        ref={primaryMeasure}
        className="pointer-events-none invisible absolute left-0 top-0 w-max whitespace-nowrap"
        aria-hidden
        inert
      >
        {primary}
      </div>
      <div
        ref={altMeasure}
        className="pointer-events-none invisible absolute left-0 top-0 w-max whitespace-nowrap"
        aria-hidden
        inert
      >
        {alt}
      </div>
      <div
        className="absolute inset-x-0 top-0 flex h-full items-center whitespace-nowrap"
        style={{
          transform: showAlt ? "translateY(-100%)" : "translateY(0)",
          transition: motion,
        }}
        aria-hidden={showAlt}
        inert={showAlt ? true : undefined}
      >
        {primary}
      </div>
      <div
        className="absolute inset-x-0 top-0 flex h-full items-center whitespace-nowrap"
        style={{
          transform: showAlt ? "translateY(0)" : "translateY(100%)",
          transition: motion,
        }}
        aria-hidden={!showAlt}
        inert={!showAlt ? true : undefined}
      >
        {alt}
      </div>
    </div>
  );
}

function HeaderLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={navClass}
        style={navStyle}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={navClass} style={navStyle}>
      {children}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const caseStudy = caseStudyFromPath(pathname);
  const detail = Boolean(caseStudy);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <header className="relative z-10 flex w-full items-center justify-start p-5">
      <div className="flex min-w-0 items-center justify-start gap-nav">
        <Link href="/" className={`shrink-0 ${navClass}`} style={navStyle}>
          Ethan Watson
        </Link>
        <nav className="flex min-w-0 items-center justify-start gap-nav">
          {headerLinks.length > 0 ? (
            <RollSlot
              animate={animate}
              delayMs={0}
              showAlt={detail}
              primary={
                <span className="flex items-center gap-nav">
                  {headerLinks.map((link) => (
                    <HeaderLink
                      key={link.href}
                      href={link.href}
                      external={link.external}
                    >
                      {link.label}
                    </HeaderLink>
                  ))}
                </span>
              }
              alt={
                caseStudy ? (
                  <span className="flex min-w-0 items-center gap-nav">
                    <span
                      aria-hidden
                      className="font-mono text-sm leading-[1.4] text-neutral-400"
                      style={navStyle}
                    >
                      /
                    </span>
                    <Link
                      href={caseStudy.href}
                      className={`${navClass} max-w-[min(52vw,28rem)] truncate`}
                      style={navStyle}
                    >
                      {caseStudy.title}
                    </Link>
                  </span>
                ) : null
              }
            />
          ) : null}
        </nav>
      </div>
    </header>
  );
}
