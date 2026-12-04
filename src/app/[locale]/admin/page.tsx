import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/auth/guards";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";
import { formatDate, inr } from "@/lib/utils";
import { Card, CardBody, Badge } from "@/components/ui/card";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminDashboard({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  await requireStaff(locale);
  const m = getMessages(locale);

  const [newLeads, pendingPayments, activeStudents, revenue, recentApps, queue] = await Promise.all([
    db.lead.count({ where: { status: "NEW" } }),
    db.payment.count({ where: { status: "PROOF_SUBMITTED" } }),
    db.enrollment.count({ where: { status: "ACTIVE" } }),
    db.payment.aggregate({ _sum: { amountPaise: true }, where: { status: "VERIFIED" } }),
    db.application.findMany({ take: 5, orderBy: { createdAt: "desc" } }),
    db.payment.findMany({
      where: { status: "PROOF_SUBMITTED" },
      include: { application: true },
      orderBy: { submittedAt: "asc" },
      take: 5,
    }),
  ]);

  const kpis = [
    { label: m.admin.kpiNewLeads, value: String(newLeads), href: `/${locale}/admin/leads` },
    { label: m.admin.kpiPendingPayments, value: String(pendingPayments), href: `/${locale}/admin/payments` },
    { label: m.admin.kpiActiveStudents, value: String(activeStudents), href: `/${locale}/admin/students` },
    { label: m.admin.kpiRevenue, value: inr(revenue._sum.amountPaise ?? 0), href: `/${locale}/admin/finance` },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold tracking-tight text-ink">{m.admin.dashboard}</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <Link key={k.label} href={k.href} className="rounded-2xl border border-line bg-white p-5 transition hover:border-brand-200">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">{k.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">{k.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-ink">{m.admin.recentApplications}</h2>
              <Link href={`/${locale}/admin/payments`} className="text-xs font-medium text-brand-700 hover:underline">
                {m.admin.payments} →
              </Link>
            </div>
            <ul className="mt-4 divide-y divide-line">
              {recentApps.length === 0 ? <li className="py-6 text-sm text-ink-soft">{m.admin.noRows}</li> : null}
              {recentApps.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{a.fullName}</p>
                    <p className="truncate text-xs text-ink-soft">{a.email}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <Badge tone="neutral">{a.status.replaceAll("_", " ").toLowerCase()}</Badge>
                    <p className="mt-1 text-[11px] text-ink-soft">{formatDate(a.createdAt, locale)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-ink">{m.admin.recentPayments}</h2>
              <Link href={`/${locale}/admin/payments`} className="text-xs font-medium text-brand-700 hover:underline">
                {m.admin.payments} →
              </Link>
            </div>
            <ul className="mt-4 divide-y divide-line">
              {queue.length === 0 ? <li className="py-6 text-sm text-ink-soft">{m.admin.noRows}</li> : null}
              {queue.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{p.application.fullName}</p>
                    <p className="font-mono text-xs text-ink-soft">{p.reference}</p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-ink">{inr(p.amountPaise)}</span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
