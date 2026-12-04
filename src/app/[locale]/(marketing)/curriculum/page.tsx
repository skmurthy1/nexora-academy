import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { curriculum } from "@/content/curriculum";
import { PageHeader } from "@/components/marketing/page-header";
import { CtaBand } from "@/components/marketing/cta-band";
import { Badge } from "@/components/ui/card";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return pageMeta({ locale, path: "/curriculum", title: m.curriculumPage.title, description: m.curriculumPage.subtitle });
}

export default async function CurriculumPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);
  const lang = locale as "en" | "kn";

  return (
    <>
      <PageHeader eyebrow={m.curriculumPage.eyebrow} title={m.curriculumPage.title} subtitle={m.curriculumPage.subtitle} />

      <section className="border-b border-line py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="h2">{m.curriculumPage.outcomesTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-ink-soft">{m.curriculumPage.note}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {m.curriculumPage.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink">
                <Check className="mt-0.5 size-4 shrink-0 text-success-600" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-12 sm:py-16">
        <div className="container-x">
          <h2 className="h2">{m.curriculumPage.tracksTitle}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {m.curriculumPage.tracks.map((t, i) => (
              <div key={t.title} className="rounded-2xl border border-line bg-white p-6">
                <Badge tone={i === 0 ? "brand" : "accent"}>{i === 0 ? m.common.builder : m.common.marketer}</Badge>
                <h3 className="mt-3 text-base font-semibold text-ink">{t.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-x space-y-10">
          {curriculum.map((stage) => (
            <div key={stage.no} className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-brand-600">{stage.no}</span>
                  <h3 className="text-lg font-semibold text-ink">{stage.name[lang]}</h3>
                </div>
                <span className="text-xs font-medium text-ink-soft">{stage.project[lang]}</span>
              </div>
              <ol className="divide-y divide-line">
                {stage.lessons.map((lesson) => (
                  <li key={lesson.no} className="flex gap-5 px-6 py-5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-xs font-semibold text-brand-700">
                      {lesson.no}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-ink">{lesson.title[lang]}</h4>
                      <p className="mt-1 text-sm leading-6 text-ink-soft">{lesson.summary[lang]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title={m.home.finalCta.title}
        body={m.home.finalCta.body}
        cta={m.curriculumPage.cta}
        href={`/${locale}/apply`}
        secondary={m.common.viewBatches}
        secondaryHref={`/${locale}/batches`}
      />
    </>
  );
}
