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

import { getLabItem, labNeighbors } from "@/lib/lab-data";
import { headerLinks } from "@/lib/site-data";

const navClass =
  "px-1 py-0.5 font-mono text-sm leading-[1.4] text-ink-soft transition-colors hover:text-ink active:text-ink";
const navStyle = {
  fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on',
} as const;
const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

function labSlugFromPath(pathname: string) {
  if (!pathname.startsWith("/lab/")) return null;
  const slug = pathname.slice("/lab/".length);
  if (!slug || slug.includes("/")) return null;
  return slug;
}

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

function IconButton({
  href,
  label,
  disabled,
  children,
}: {
  href?: string;
  label: string;
  disabled?: boolean;
  children: ReactNode;
}) {
  const className =
    "flex size-7 items-center justify-center rounded-[6px] text-ink-soft transition-colors hover:bg-neutral-100 hover:text-ink";

  if (disabled || !href) {
    return (
      <span aria-hidden className={`${className} pointer-events-none text-neutral-400`}>
        {children}
      </span>
    );
  }

  return (
    <Link href={href} aria-label={label} className={className}>
      {children}
    </Link>
  );
}

export function LabHeader() {
  const pathname = usePathname();
  const slug = labSlugFromPath(pathname);
  const item = slug ? getLabItem(slug) : undefined;
  const detail = Boolean(item && !item.href);
  const neighbors = item ? labNeighbors(item.id) : { prev: null, next: null };
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <header className="flex w-full items-center justify-between gap-4 p-5">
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
                item ? (
                  <span className="flex min-w-0 items-center gap-nav">
                    <span
                      aria-hidden
                      className="font-mono text-sm leading-[1.4] text-neutral-400"
                      style={navStyle}
                    >
                      /
                    </span>
                    <Link
                      href={`/lab/${item.id}`}
                      className={`${navClass} max-w-[min(52vw,28rem)] truncate`}
                      style={navStyle}
                    >
                      {item.title}
                    </Link>
                  </span>
                ) : null
              }
            />
          ) : null}
        </nav>
      </div>

      <RollSlot
        animate={animate}
        delayMs={120}
        showAlt={detail}
        primary={<span className="block h-[1.4em] w-0" />}
        alt={
          item ? (
            <div className="flex items-center gap-0.5">
              <IconButton
                href={neighbors.prev ? `/lab/${neighbors.prev.id}` : undefined}
                label="Previous lab item"
                disabled={!neighbors.prev}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path
                    d="M3.5 8.5L7 5L10.5 8.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </IconButton>
              <IconButton
                href={neighbors.next ? `/lab/${neighbors.next.id}` : undefined}
                label="Next lab item"
                disabled={!neighbors.next}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path
                    d="M3.5 5.5L7 9L10.5 5.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </IconButton>
              <IconButton href="/lab" label="Back to lab">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path
                    d="M4 4L10 10M10 4L4 10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </IconButton>
            </div>
          ) : (
            <span className="block h-[1.4em] w-0" />
          )
        }
      />
    </header>
  );
}
