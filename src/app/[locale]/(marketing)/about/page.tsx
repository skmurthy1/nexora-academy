import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/marketing/page-header";
import { CtaBand } from "@/components/marketing/cta-band";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return pageMeta({ locale, path: "/about", title: m.aboutPage.title, description: m.aboutPage.body1 });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);

  return (
    <>
      <PageHeader eyebrow={m.aboutPage.eyebrow} title={m.aboutPage.title} />

      <section className="border-b border-line py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-sm leading-7 text-ink-soft sm:text-base">
            <p>{m.aboutPage.body1}</p>
            <p>{m.aboutPage.body2}</p>
            <p className="font-medium text-ink">{m.aboutPage.body3}</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <h2 className="text-sm font-semibold text-ink">{m.aboutPage.statsTitle}</h2>
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6">
              {m.aboutPage.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs uppercase tracking-wider text-ink-soft">{s.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-12 sm:py-16">
        <div className="container-x">
          <h2 className="h2">{m.aboutPage.valuesTitle}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {m.aboutPage.values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="text-base font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-12 sm:py-16">
        <div className="container-x max-w-3xl">
          <h2 className="h2">{m.aboutPage.facilityTitle}</h2>
          <p className="mt-4 text-sm leading-7 text-ink-soft">{m.aboutPage.facilityBody}</p>
        </div>
      </section>

      <CtaBand
        title={m.contactPage.visitTitle}
        body={m.contactPage.visitBody}
        cta={m.aboutPage.cta}
        href={`/${locale}/contact`}
        secondary={m.nav.pricing}
        secondaryHref={`/${locale}/pricing`}
      />
    </>
  );
}
