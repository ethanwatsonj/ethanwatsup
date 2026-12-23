import { LabGrid } from "@/components/lab/lab-grid";
import { labMeta } from "@/lib/lab-data";

export function LabPage() {
  return (
    <div className="flex w-full max-w-case flex-col items-center">
      <main className="flex w-full flex-col gap-9 px-5 pb-16 pt-10 tablet:gap-10 tablet:px-10 tablet:py-6 desktop:pb-16 desktop:pt-6">
        <section className="flex w-full flex-col items-start gap-6 p-0 desktop:py-10">
          <h1 className="w-full text-start font-sans text-[2rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
            {labMeta.title}
          </h1>
        </section>
        <LabGrid />
      </main>
    </div>
  );
}
