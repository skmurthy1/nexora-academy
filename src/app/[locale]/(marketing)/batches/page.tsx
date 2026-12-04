export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { db } from "@/lib/db";
import { formatDate, inr } from "@/lib/utils";
import { PageHeader } from "@/components/marketing/page-header";
import { CtaBand } from "@/components/marketing/cta-band";
import { Badge, EmptyState } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { getAppSettings } from "@/lib/settings";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return pageMeta({ locale, path: "/batches", title: m.nav.batches, description: m.home.facility.body });
}

export default async function BatchesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);
  const settings = await getAppSettings();

  const batches = await db.batch
    .findMany({
      where: { status: { in: ["PLANNED", "OPEN", "FULL", "RUNNING"] }, startDate: { gte: new Date(Date.now() - 7 * 86400000) } },
      orderBy: { startDate: "asc" },
      take: 12,
    })
    .catch(() => []);

  const modeLabel: Record<string, string> = {
    OFFLINE: m.common.offline,
    ONLINE: m.common.online,
    HYBRID: m.common.hybrid,
  };

  return (
    <>
      <PageHeader eyebrow={m.nav.batches} title={m.home.finalCta.title} subtitle={m.home.facility.body} />

      <section className="py-12 sm:py-16">
        <div className="container-x">
          {batches.length === 0 ? (
            <EmptyState title={m.contactPage.visitTitle}>
              <p>{m.applyPage.batchHelp}</p>
              <ButtonLink href={`/${locale}/apply`} size="lg" className="mt-4">
                {m.common.apply}
              </ButtonLink>
            </EmptyState>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {batches.map((b) => {
                const left = Math.max(0, b.capacity - b.seatsBooked);
                const full = left === 0;
                return (
                  <div key={b.id} className="flex flex-col rounded-2xl border border-line bg-white p-6">
                    <div className="flex items-center justify-between gap-3">
                      <Badge tone={b.mode === "ONLINE" ? "brand" : "success"}>{modeLabel[b.mode] ?? b.mode}</Badge>
                      <Badge tone={full ? "danger" : "neutral"}>
                        {full ? m.common.full : m.common.seatsLeft.replace("{n}", String(left))}
                      </Badge>
                    </div>
                    <h2 className="mt-4 text-base font-semibold text-ink">{b.name}</h2>
                    <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                      <li className="flex items-center gap-2">
                        <CalendarDays className="size-4 text-brand-600" />
                        {formatDate(b.startDate, locale)}
                        {b.endDate ? ` – ${formatDate(b.endDate, locale)}` : ""}
                      </li>
                      <li className="flex items-center gap-2">
                        <Users className="size-4 text-brand-600" />
                        {b.capacity} {m.common.seats}
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin className="size-4 text-brand-600" />
                        {b.location ?? m.brand.city}
                      </li>
                    </ul>
                    <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
                      <span className="text-sm font-semibold text-ink">{inr(settings.pricePaise)}</span>
                      <Link href={`/${locale}/apply?batch=${b.id}`} className="text-sm font-medium text-brand-700 hover:underline">
                        {full ? m.common.full : m.common.apply} →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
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
