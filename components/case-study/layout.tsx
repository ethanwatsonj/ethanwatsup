import Image from "next/image";
import { Children, isValidElement, type ReactNode } from "react";

import { StickyNav, type NavLink } from "@/components/case-study/sticky-nav";
import { SiteFooter } from "@/components/site-footer";

/**
 * Spacing for text and images that follow each other in an MDX file. Everything
 * sits gap-visual apart by default. Text is pulled in close under its heading,
 * and a new heading or section starts further down.
 */
const flow =
  "flex flex-col [&>*+*]:mt-visual [&>h2+h3]:mt-visual [&>h2+p]:mt-tight [&>h3+p]:mt-tight [&>p+p]:mt-4 [&>p+ul]:mt-4 [&>ul+p]:mt-4 [&>*+section]:mt-section [&>*+[data-eyebrow]]:mt-section [&>[data-eyebrow]+h2]:mt-tight [&>[data-eyebrow]+p]:mt-tight";
const sectionFlow = `${flow} [&>*+h2]:mt-section [&>*+h3]:mt-group`;

/** Page background, column and footer around a case study's MDX. */
export function CaseStudyPage({ children }: { children: ReactNode }) {
  return (
    <div className="-mt-header flex min-h-full w-full scroll-mt-16 flex-col items-center bg-background pt-header">
      <div className="flex w-full max-w-case flex-col items-center">
        <main className="flex w-full flex-col px-5 pb-16 pt-10 tablet:px-10 tablet:pt-12 desktop:pb-16 desktop:pt-16 [&>*+*]:mt-visual [&>*+*:last-child]:mt-section">
          {children}
        </main>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}

/** A write-up under a Lab item, which brings its own title and page. */
export function LabWriteUp({ children }: { children: ReactNode }) {
  return <div className={`w-full ${sectionFlow}`}>{children}</div>;
}

/** Title, summary, stats and button. A Testimonial goes beside them on desktop. */
export function Hero({
  logo,
  role,
  children,
}: {
  logo?: string;
  role?: string;
  children: ReactNode;
}) {
  const items = Children.toArray(children);
  const isAside = (item: ReactNode) =>
    isValidElement(item) && item.type === Testimonial;
  const aside = items.filter(isAside);

  const copy = (
    <div
      className={`flex w-full flex-col items-start [&>*+*]:mt-6 [&>*+h1]:mt-tight [&>h1+p]:mt-tight ${
        aside.length
          ? "min-w-0 flex-1 desktop:max-w-headline desktop:pr-6 [&>p]:max-w-none"
          : ""
      }`}
    >
      {role ? (
        <div className="mb-tight flex items-center gap-2">
          {logo ? (
            <Image
              src={logo}
              alt=""
              width={24}
              height={24}
              className="size-6 shrink-0"
            />
          ) : null}
          <p className="font-sans text-body text-muted-foreground">{role}</p>
        </div>
      ) : null}
      {items.filter((item) => !isAside(item))}
    </div>
  );

  return (
    <section
      id="overview"
      className={`flex w-full scroll-mt-24 flex-col ${
        aside.length
          ? "items-stretch gap-6 desktop:flex-row desktop:items-start desktop:justify-between desktop:gap-12"
          : ""
      }`}
    >
      {copy}
      {aside}
    </section>
  );
}

export function Testimonial({
  name,
  photo,
  children,
}: {
  name: string;
  photo: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex w-full max-w-none flex-row items-start gap-3 rounded-sm border border-border bg-background p-4 desktop:max-w-[360px] desktop:flex-1 desktop:flex-col desktop:gap-3">
      <Image
        src={photo}
        alt=""
        width={56}
        height={56}
        className="size-14 shrink-0 rounded object-cover"
      />
      <figcaption className="flex min-w-0 flex-col gap-2 [&>p]:max-w-none [&>p]:text-wrap [&>p+p]:text-body">
        <p className="font-sans text-label text-foreground">{name}</p>
        {children}
      </figcaption>
    </figure>
  );
}

/** Collects the side menu from the sections that have an id and a label. */
export function navLinks(children: ReactNode): NavLink[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ id?: string; label?: string }>(child)) return [];
    const { id, label } = child.props;
    return id && label ? [{ label, href: `#${id}` }] : [];
  });
}

/** Everything under the hero, with the side menu next to it on desktop. */
export function Body({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full items-start gap-20">
      <div className={`min-w-0 flex-1 ${sectionFlow}`}>{children}</div>
      <StickyNav items={navLinks(children)} />
    </div>
  );
}

/** A part of the page. Give it a label to list it in the side menu. */
export function Section({
  id,
  children,
}: {
  id: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${sectionFlow}`}>
      {children}
    </section>
  );
}

/** Keeps short items under one heading closer together than full sections. */
export function Group({
  loose = false,
  children,
}: {
  loose?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`w-full ${flow} ${
        loose
          ? "[&>*+h2]:mt-section [&>*+h3]:mt-section"
          : "[&>*+h2]:mt-group [&>*+h3]:mt-group"
      }`}
    >
      {children}
    </div>
  );
}

/** Small headings with text, side by side. */
export function Columns({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full gap-x-10 gap-y-visual tablet:grid-cols-2">
      {children}
    </div>
  );
}

export function Column({ children }: { children: ReactNode }) {
  return <div className={`w-full ${sectionFlow}`}>{children}</div>;
}
