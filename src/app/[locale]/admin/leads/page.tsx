import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { LeadStatus } from "@prisma/client";
import { requireStaff } from "@/lib/auth/guards";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Alert, Badge, Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { updateLeadAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Leads — Admin", robots: { index: false } };

const STATUSES: LeadStatus[] = ["NEW", "CONTACTED", "QUALIFIED", "CONVERTED", "LOST"];

export default async function AdminLeadsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ status?: string; saved?: string; error?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await requireStaff(locale);
  if (user.role !== "OWNER" && user.role !== "COUNSELLOR") redirect(`/${locale}/admin`);
  const { status, saved, error } = await searchParams;
  const m = getMessages(locale);

  const statusLabels: Record<LeadStatus, string> = {
    NEW: m.admin.statusNew,
    CONTACTED: m.admin.statusContacted,
    QUALIFIED: m.admin.statusQualified,
    CONVERTED: m.admin.statusConverted,
    LOST: m.admin.statusLost,
  };
  const filter = STATUSES.includes(status as LeadStatus) ? (status as LeadStatus) : undefined;

  const leads = await db.lead.findMany({
    where: filter ? { status: filter } : undefined,
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  const counts = await db.lead.groupBy({ by: ["status"], _count: { _all: true } });
  const countOf = (s: LeadStatus) => counts.find((c) => c.status === s)?._count._all ?? 0;
  const total = counts.reduce((sum, c) => sum + c._count._all, 0);

  const tab = (s?: LeadStatus) => {
    const active = filter === s;
    const href = s ? `/${locale}/admin/leads?status=${s}` : `/${locale}/admin/leads`;
    return (
      <Link
        key={s ?? "ALL"}
        href={href}
        className={`rounded-full border px-3 py-1 text-xs font-medium ${
          active ? "border-ink bg-ink text-[#fff]" : "border-line bg-white text-ink-soft hover:text-ink"
        }`}
      >
        {s ? statusLabels[s] : m.common.all} ({s ? countOf(s) : total})
      </Link>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="h2">{m.admin.leads}</h1>
        <p className="mt-1 text-sm text-ink-soft">{total} total · newest first</p>
      </div>

      {saved === "1" && <Alert tone="success">{m.admin.saved}</Alert>}
      {error === "1" && <Alert tone="danger">{m.common.error}</Alert>}

      <div className="flex flex-wrap gap-2">
        {tab()}
        {STATUSES.map((s) => tab(s))}
      </div>

      {leads.length === 0 ? (
        <Card className="p-8 text-center text-sm text-ink-soft">{m.admin.noRows}</Card>
      ) : (
        <div className="space-y-3">
          {leads.map((lead) => (
            <Card key={lead.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-ink">{lead.name}</p>
                  <p className="text-xs text-ink-soft">
                    {lead.email} · {lead.phone}
                  </p>
                  <p className="mt-1 text-xs text-ink-soft">
                    {[lead.city, lead.track?.toLowerCase(), lead.source].filter(Boolean).join(" · ") || "—"}
                  </p>
                </div>
                <div className="text-right">
                  <Badge tone={lead.status === "NEW" ? "brand" : lead.status === "LOST" ? "danger" : "neutral"}>
                    {statusLabels[lead.status]}
                  </Badge>
                  <p className="mt-1 text-[11px] text-ink-soft">{formatDate(lead.createdAt, locale)}</p>
                </div>
              </div>
              {lead.message ? (
                <p className="mt-3 rounded-xl bg-paper p-3 text-sm leading-6 text-ink-soft">{lead.message}</p>
              ) : null}
              <details className="mt-3">
                <summary className="cursor-pointer text-xs font-medium text-brand-700 hover:underline">
                  {m.admin.saveLead}…
                </summary>
                <form action={updateLeadAction} className="mt-3 grid gap-3 sm:grid-cols-[160px_1fr_auto] sm:items-end">
                  <input type="hidden" name="uiLocale" value={locale} />
                  <input type="hidden" name="leadId" value={lead.id} />
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-ink">{m.admin.leadStatus}</span>
                    <Select name="status" defaultValue={lead.status}>
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {statusLabels[s]}
                        </option>
                      ))}
                    </Select>
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-ink">{m.admin.leadNotes}</span>
                    <input
                      name="notes"
                      defaultValue={lead.notes ?? ""}
                      maxLength={1000}
                      className="h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink shadow-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
                    />
                  </label>
                  <button className="h-11 rounded-xl bg-ink px-4 text-sm font-medium text-[#fff] hover:opacity-90">
                    {m.common.save}
                  </button>
                </form>
              </details>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
