import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/auth/guards";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";
import { db } from "@/lib/db";
import { formatDateTime } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Audit log — Admin", robots: { index: false } };

export default async function AdminAuditPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  await requireStaff(locale);
  const { q } = await searchParams;
  const m = getMessages(locale);
  const query = (q ?? "").trim();

  const entries = await db.auditLog.findMany({
    where: query
      ? {
          OR: [
            { action: { contains: query, mode: "insensitive" } },
            { entityType: { contains: query, mode: "insensitive" } },
            { entityId: { contains: query } },
          ],
        }
      : undefined,
    include: { actor: { select: { name: true, email: true, role: true } } },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="h2">{m.admin.auditTitle}</h1>
          <p className="mt-1 text-sm text-ink-soft">Latest {entries.length} entries · every staff mutation is recorded</p>
        </div>
        <form className="flex items-center gap-2">
          <input
            name="q"
            defaultValue={query}
            placeholder={m.admin.action}
            className="h-9 w-56 rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand-400"
          />
          <button className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink hover:bg-paper">
            {m.admin.filter}
          </button>
        </form>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead>
            <tr className="border-b border-line bg-paper text-left text-xs uppercase tracking-wider text-ink-soft">
              <th className="px-5 py-3 font-medium">{m.admin.when}</th>
              <th className="px-5 py-3 font-medium">{m.admin.actor}</th>
              <th className="px-5 py-3 font-medium">{m.admin.action}</th>
              <th className="px-5 py-3 font-medium">{m.admin.entity}</th>
              <th className="px-5 py-3 font-medium">IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {entries.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-ink-soft">
                  {m.admin.noRows}
                </td>
              </tr>
            ) : null}
            {entries.map((entry) => (
              <tr key={entry.id} className="hover:bg-paper/60">
                <td className="whitespace-nowrap px-5 py-3 text-xs text-ink-soft">
                  {formatDateTime(entry.createdAt, locale)}
                </td>
                <td className="px-5 py-3">
                  <span className="block text-ink">{entry.actor?.name ?? "system"}</span>
                  <span className="block text-[11px] text-ink-soft">{entry.actorRole ?? entry.actor?.role ?? "—"}</span>
                </td>
                <td className="px-5 py-3 font-mono text-xs text-ink">{entry.action}</td>
                <td className="px-5 py-3">
                  <span className="block text-xs text-ink">{entry.entityType}</span>
                  <span className="block max-w-[18ch] truncate font-mono text-[11px] text-ink-soft">{entry.entityId}</span>
                </td>
                <td className="px-5 py-3 font-mono text-[11px] text-ink-soft">{entry.ip ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
