import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getAppSettings } from "@/lib/settings";
import { PageHeader } from "@/components/marketing/page-header";
import { FaqList } from "@/components/marketing/faq-list";
import { ButtonLink } from "@/components/ui/button";
import { inr } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return pageMeta({ locale, path: "/pricing", title: m.pricingPage.title, description: m.pricingPage.subtitle });
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);
  const settings = await getAppSettings();

  return (
    <>
      <PageHeader eyebrow={m.pricingPage.eyebrow} title={m.pricingPage.title} subtitle={m.pricingPage.subtitle} />

      <section className="border-b border-line py-12 sm:py-16">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-brand-200 bg-white p-8 shadow-lg shadow-brand-900/5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{m.brand.name}</p>
            <div className="mt-3 flex items-end gap-2">
              <span className="text-5xl font-semibold tracking-tight text-ink">{inr(settings.pricePaise)}</span>
              <span className="pb-2 text-sm text-ink-soft">{m.home.pricing.period}</span>
            </div>
            <ul className="mt-7 space-y-3 border-t border-line pt-6">
              {m.home.pricing.inclusions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-success-600" />
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href={`/${locale}/apply`} size="lg" className="mt-7 w-full">
              {m.home.pricing.cta}
            </ButtonLink>
            <p className="mt-3 text-center text-xs text-ink-soft">{m.payPage.gstNote}</p>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <ShieldCheck className="size-4 text-success-600" />
                {m.home.pricing.safeguard}
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                <Link href={`/${locale}/legal/refund`} className="underline underline-offset-2 hover:text-ink">
                  {m.pricingPage.refundCta}
                </Link>
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="text-sm font-semibold text-ink">{m.payPage.stepsTitle}</h2>
              <ol className="mt-3 space-y-2 text-sm leading-6 text-ink-soft">
                {m.payPage.steps.map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="font-semibold text-brand-600">{i + 1}.</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-sm font-semibold text-ink">{m.home.pricing.title}</p>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{m.home.pricing.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="h2">{m.pricingPage.faqTitle}</h2>
          <FaqList items={m.pricingPage.faqs} />
        </div>
      </section>
    </>
  );
}
