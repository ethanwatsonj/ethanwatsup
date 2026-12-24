import type { ReactNode } from "react";

const measure = "w-full max-w-measure";
const prose = "font-sans text-prose font-normal text-pretty text-ink-soft";

/** One or more paragraphs or lists at reading width. */
export function Copy({ children }: { children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-4 ${prose} ${measure}`}>{children}</div>
  );
}

/** A smaller heading inside a section, with its text pulled in close. */
export function SubBlock({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col *:not-first:mt-visual [&>h3+.max-w-measure]:mt-tight">
      <h3 className="w-full max-w-headline font-sans text-subheading text-balance text-ink">
        {title}
      </h3>
      {children}
    </div>
  );
}
