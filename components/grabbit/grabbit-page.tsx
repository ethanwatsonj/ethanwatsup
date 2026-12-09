import { CaseImage, CaseVideo } from "@/components/grabbit/media";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  etcSection,
  featureCards,
  featureSections,
  grabbitMeta,
  iosSection,
} from "@/lib/grabbit-data";

const prose = "font-sans text-lg font-normal leading-[1.6] text-ink-soft";
const sectionHeading =
  "font-sans text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-ink";
const cardHeading =
  "font-sans text-[1.375rem] font-medium leading-[1.25] tracking-[-0.01em] text-ink";

export function GrabbitPage() {
  return (
    <div className="flex min-h-full w-full flex-col items-center bg-white">
      <div className="flex w-full max-w-page flex-col items-center">
        <SiteHeader />

        <main className="flex w-full max-w-[1200px] flex-col items-center gap-9 px-4 pb-10 pt-10 tablet:gap-14 tablet:p-6 desktop:gap-14 desktop:px-pad desktop:pb-10 desktop:pt-6">
          {/* Hero */}
          <section className="flex w-full flex-col items-center gap-6 p-0 desktop:p-10">
            <h1 className="w-full text-center font-sans text-[2rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
              {grabbitMeta.title}
            </h1>

            <p
              className={`${prose} w-full max-w-[480px] text-center text-ink-muted`}
            >
              {grabbitMeta.summary}
            </p>

            <div className="flex w-min flex-col items-center gap-6 tablet:flex-row">
              <a
                href={grabbitMeta.downloadHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-sm bg-ink px-4 py-3 font-sans text-base font-semibold leading-[1.25] tracking-[0.02em] text-paper-soft transition-colors hover:bg-ink-strong"
              >
                {grabbitMeta.downloadLabel}
              </a>
              <a
                href={grabbitMeta.followHref}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 font-sans text-lg leading-[1.6] text-blue-500 underline"
              >
                {grabbitMeta.followLabel}
              </a>
            </div>
          </section>

          <CaseVideo src={grabbitMeta.heroVideo} rounded="rounded-sm" />

          {/* Feature cards */}
          <section className="flex w-full flex-col items-stretch gap-6 desktop:flex-row desktop:items-start">
            {featureCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-1 flex-col gap-4 rounded-sm border border-neutral-200 bg-paper-soft p-4"
              >
                <div className="flex flex-col gap-2">
                  <h3 className={cardHeading}>{card.title}</h3>
                  <p className={prose}>{card.body}</p>
                </div>
                <CaseImage
                  src={card.src}
                  alt={card.title}
                  width={card.width}
                  height={card.height}
                  rounded="rounded-[12px]"
                  className="border border-neutral-200"
                />
              </article>
            ))}
          </section>

          {/* Feature demos */}
          {featureSections.map((section) => (
            <section
              key={section.title}
              className="flex w-full flex-col items-center gap-4"
            >
              <div className="flex w-full flex-col items-center gap-2">
                <h2 className={`${sectionHeading} w-full text-center`}>
                  {section.title}
                </h2>
                {section.body ? (
                  <p className={`${prose} w-full text-center text-ink-muted`}>
                    {section.body}
                  </p>
                ) : null}
              </div>
              <CaseVideo src={section.media.src} rounded="rounded-md" />
            </section>
          ))}

          {/* Etc */}
          <section className="flex w-full flex-col items-center gap-4">
            <h2 className={`${sectionHeading} w-full text-center`}>
              {etcSection.title}
            </h2>
            <div className="grid w-full grid-cols-3 gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
              <div className="col-span-2">
                <CaseImage
                  src={etcSection.image.src}
                  alt=""
                  width={etcSection.image.width}
                  height={etcSection.image.height}
                  rounded="rounded-md"
                />
              </div>
              <div className="col-span-1">
                <CaseVideo src={etcSection.video} rounded="rounded-md" />
              </div>
            </div>
          </section>

          {/* iOS */}
          <section className="flex w-full flex-row items-center gap-4 rounded-sm border border-neutral-200 bg-paper-soft p-6">
            <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
              <h2 className={`${sectionHeading} w-full text-start`}>
                {iosSection.title}
              </h2>
              <p className={`${prose} w-full text-start`}>{iosSection.body}</p>
            </div>
            <div className="w-px max-w-[280px] flex-1">
              <CaseVideo
                src={iosSection.video}
                rounded="rounded-[32px]"
                className="aspect-[230/500]"
                objectCover
              />
            </div>
          </section>
        </main>
      </div>
      <SiteFooter />
      <div id="overlay" />
    </div>
  );
}
