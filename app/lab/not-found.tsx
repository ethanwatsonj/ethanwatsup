import Link from "next/link";

export default function LabNotFound() {
  return (
    <div className="flex w-full max-w-case flex-col items-start gap-4 px-5 py-16 tablet:px-10">
      <h1 className="font-sans text-[2rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
        Lab item not found
      </h1>
      <Link
        href="/lab"
        className="font-mono text-sm leading-[1.4] text-ink-soft transition-colors hover:text-ink"
      >
        ← back to lab
      </Link>
    </div>
  );
}
