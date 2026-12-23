import type { ReactNode } from "react";

/**
 * One idea in a case study: a heading, an optional description, then visuals.
 * Children sit gap-visual apart. A description (reading-width text straight
 * after the heading) is pulled in close so it reads as part of the heading.
 */
export function SectionBlock({
  title,
  children,
  wideTitle = false,
}: {
  title: ReactNode;
  children?: ReactNode;
  wideTitle?: boolean;
}) {
  return (
    <div className="flex w-full flex-col items-stretch *:not-first:mt-visual [&>h2+.max-w-measure]:mt-tight">
      <h2
        className={`w-full font-sans text-heading text-balance text-ink ${wideTitle ? "" : "max-w-headline"}`}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
