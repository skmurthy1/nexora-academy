import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/marketing/page-header";
import { FaqList } from "@/components/marketing/faq-list";
import { CtaBand } from "@/components/marketing/cta-band";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return pageMeta({ locale, path: "/faq", title: m.faqPage.title, description: m.faqPage.subtitle });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: m.faqPage.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader eyebrow={m.faqPage.eyebrow} title={m.faqPage.title} subtitle={m.faqPage.subtitle} />
      <section className="py-12 sm:py-16">
        <div className="container-x max-w-3xl">
          <FaqList items={m.faqPage.items} />
        </div>
      </section>
      <CtaBand
        title={m.home.finalCta.title}
        body={m.home.finalCta.body}
        cta={m.home.finalCta.cta}
        href={`/${locale}/apply`}
        secondary={m.home.finalCta.secondary}
        secondaryHref={`/${locale}/contact`}
      />
    </>
  );
}
