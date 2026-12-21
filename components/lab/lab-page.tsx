import { StickyNav } from "@/components/lab/sticky-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { labMeta, labSections } from "@/lib/lab-data";

const prose = "font-sans text-lg font-normal leading-[1.6] text-ink-soft";
const sectionHeading =
  "font-sans text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-ink";

export function LabPage() {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-white">
      <SiteHeader />
      <div className="flex w-full max-w-page flex-col items-center">
        <main className="flex w-full flex-col gap-9 px-5 pb-16 pt-10 tablet:gap-14 tablet:px-10 tablet:py-6 desktop:gap-14 desktop:pb-16 desktop:pt-6">
          <section className="flex w-full flex-col items-start gap-6 p-0 desktop:py-10">
            <h1 className="w-full text-start font-sans text-[2rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
              {labMeta.title}
            </h1>
          </section>

          <div className="flex w-full items-start gap-20">
            <div className="flex min-w-0 flex-1 flex-col gap-16 desktop:gap-20">
              {labSections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="flex w-full scroll-mt-24 flex-col items-start gap-4"
                >
                  <div className="flex w-full flex-col items-start gap-2">
                    <h2 className={`${sectionHeading} w-full text-start`}>
                      {section.title}
                    </h2>
                    {section.body ? (
                      <p className={`${prose} w-full text-start text-ink-muted`}>
                        {section.body}
                      </p>
                    ) : null}
                  </div>
                  {"video" in section ? (
                    <div className="w-full overflow-hidden rounded-md border border-neutral-200 bg-black">
                      <video
                        src={section.video}
                        className="h-auto w-full"
                        controls
                        playsInline
                        preload="metadata"
                      />
                    </div>
                  ) : null}
                  {"videos" in section
                    ? section.videos.map((src) => (
                        <div
                          key={src}
                          className="w-full overflow-hidden rounded-md border border-neutral-200 bg-black"
                        >
                          <video
                            src={src}
                            className="h-auto w-full"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                          />
                        </div>
                      ))
                    : null}
                </section>
              ))}
            </div>

            <StickyNav />
          </div>
        </main>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
