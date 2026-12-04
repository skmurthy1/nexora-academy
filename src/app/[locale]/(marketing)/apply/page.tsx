export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { db } from "@/lib/db";
import { getAppSettings } from "@/lib/settings";
import { inr } from "@/lib/utils";
import { PageHeader } from "@/components/marketing/page-header";
import { ApplyForm } from "./apply-form";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return pageMeta({ locale, path: "/apply", title: m.applyPage.title, description: m.applyPage.subtitle });
}

export default async function ApplyPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ batch?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { batch } = await searchParams;
  const m = getMessages(locale);
  const settings = await getAppSettings();

  const batches = await db.batch
    .findMany({
      where: { status: { in: ["OPEN", "PLANNED"] }, startDate: { gte: new Date() } },
      orderBy: { startDate: "asc" },
      take: 8,
    })
    .catch(() => []);

  const options = batches
    .filter((b) => b.seatsBooked < b.capacity)
    .map((b) => ({ id: b.id, name: b.name, seatsLeft: b.capacity - b.seatsBooked, mode: b.mode }));

  return (
    <>
      <div className="border-b border-line bg-paper">
        <div className="container-x py-10 sm:py-14">
          <p className="eyebrow">{m.applyPage.eyebrow}</p>
          <h1 className="h1 mt-3">{m.applyPage.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft">{m.applyPage.subtitle}</p>
        </div>
      </div>

      <div className="container-x grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
          <ApplyForm
            locale={locale}
            batches={options}
            defaultBatch={batch}
            priceLabel={inr(settings.pricePaise)}
            labels={{
              step1: m.applyPage.step1,
              step2: m.applyPage.step2,
              fullName: m.applyPage.fullName,
              email: m.applyPage.email,
              phone: m.applyPage.phone,
              city: m.applyPage.city,
              track: m.applyPage.track,
              trackHelp: m.applyPage.trackHelp,
              builder: m.common.builder,
              marketer: m.common.marketer,
              mode: m.applyPage.mode,
              modeHelp: m.applyPage.modeHelp,
              offline: m.common.offline,
              online: m.common.online,
              hybrid: m.common.hybrid,
              batch: m.applyPage.batch,
              batchHelp: m.applyPage.batchHelp,
              noBatch: m.applyPage.noBatch,
              refCode: m.applyPage.refCode,
              notes: m.applyPage.notes,
              agree: m.applyPage.agree,
              submit: m.applyPage.submit,
              optional: m.common.optional,
            }}
          />
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/50 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{m.applyPage.summaryTitle}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-ink">{inr(settings.pricePaise)}</p>
            <p className="text-xs text-ink-soft">{m.home.pricing.period}</p>
            <ul className="mt-4 space-y-2 border-t border-brand-100 pt-4">
              {m.home.pricing.inclusions.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs leading-5 text-ink-soft">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-success-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-medium text-ink">
              <ShieldCheck className="size-4 text-success-600" />
              {m.home.pricing.safeguard}
            </p>
            <p className="mt-2 text-xs leading-5 text-ink-soft">{m.payPage.subtitle}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
