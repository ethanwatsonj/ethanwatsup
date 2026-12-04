import Image from "next/image";

import type { DetailPage } from "@/lib/site-data";

export function DetailPageView({ page }: { page: DetailPage }) {
  return (
    <div className="space-y-16 pb-20">
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 pt-14 md:grid-cols-[1.05fr,0.95fr] md:px-10 md:pt-18">
        <div className="space-y-6">
          {page.eyebrow ? (
            <p className="text-sm tracking-[0.18em] text-black/55 uppercase">{page.eyebrow}</p>
          ) : null}
          <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
            {page.title}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-black/70">{page.summary}</p>
          {page.cta ? (
            <div>
              <a
                href={page.cta.href}
                target={page.cta.external ? "_blank" : undefined}
                rel={page.cta.external ? "noreferrer" : undefined}
                className="inline-flex rounded-full border border-black bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-black/90"
              >
                {page.cta.label}
              </a>
            </div>
          ) : null}
        </div>
        <div className="space-y-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-[#e9e3d8] aspect-[4/3] shadow-[0_35px_90px_rgba(25,25,25,0.08)]">
            {page.image ? (
              <Image
                src={page.image}
                alt=""
                fill
                className="object-cover object-center"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.06),_transparent_55%)]" />
            )}
          </div>
          {page.heroStats?.length ? (
            <dl className="grid gap-4 sm:grid-cols-3">
              {page.heroStats.map((stat) => (
                <div key={stat.label} className="rounded-[1.5rem] border border-black/10 bg-white p-5">
                  <dt className="text-xs font-semibold tracking-[0.18em] text-black/45 uppercase">
                    {stat.label}
                  </dt>
                  <dd className="mt-3 font-serif text-2xl tracking-tight">{stat.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl space-y-8 px-6 md:px-10">
        {page.sections.map((section) => (
          <article key={section.title} className="rounded-[2rem] border border-black/10 bg-white p-7 shadow-[0_18px_50px_rgba(25,25,25,0.04)] md:p-9">
            <h2 className="font-serif text-3xl tracking-tight text-balance">{section.title}</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-8 text-black/72">
              {section.body?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets ? (
                <ul className="space-y-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.quote ? (
                <blockquote className="border-l-2 border-black/15 pl-4 font-serif text-2xl leading-10 tracking-tight text-black/80">
                  {section.quote}
                </blockquote>
              ) : null}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
