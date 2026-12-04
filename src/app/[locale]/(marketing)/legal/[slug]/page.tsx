import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { legalDocs } from "@/content/legal";
import { PageHeader } from "@/components/marketing/page-header";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return legalDocs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const doc = legalDocs.find((d) => d.slug === slug);
  if (!doc) return {};
  return pageMeta({ locale, path: `/legal/${slug}`, title: doc.title, description: doc.intro });
}

export default async function LegalPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const doc = legalDocs.find((d) => d.slug === slug);
  if (!doc) notFound();
  const m = getMessages(locale);

  return (
    <>
      <PageHeader eyebrow={m.legal.updated + " · " + doc.updated} title={doc.title} subtitle={doc.intro} />
      {locale === "kn" ? (
        <div className="container-x pt-6">
          <p className="rounded-xl border border-line bg-paper px-4 py-3 text-xs leading-5 text-ink-soft">
            ಕಾನೂನು ಪಠ್ಯವನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಒದಗಿಸಲಾಗಿದೆ. ಯಾವುದೇ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.
          </p>
        </div>
      ) : null}
      <article aria-label={doc.title} className="container-x max-w-3xl py-10 sm:py-14">
        <div className="space-y-9">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-base font-semibold text-ink">{section.heading}</h2>
              <div className="mt-3 space-y-3">
                {section.body.map((p) => (
                  <p key={p} className="text-sm leading-7 text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
