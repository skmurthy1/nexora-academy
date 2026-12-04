import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Badge, Card, CardBody } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { createBatchAction, updateBatchStatusAction } from "./actions";

export const dynamic = "force-dynamic";

const statusTone: Record<string, "neutral" | "brand" | "success" | "warn" | "danger"> = {
  PLANNED: "neutral",
  OPEN: "brand",
  FULL: "warn",
  RUNNING: "success",
  COMPLETED: "success",
  CANCELLED: "danger",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: "Batches — Admin", robots: { index: false } };
}

export default async function AdminBatchesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { saved, error } = await searchParams;
  const user = await getCurrentUser();
  if (!user || !["OWNER", "TRAINER"].includes(user.role)) redirect(`/${locale}/admin`);
  const m = getMessages(locale);

  const batches = await db.batch.findMany({
    orderBy: { startDate: "asc" },
    include: { _count: { select: { enrollments: true } } },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="h2">{m.admin.batches}</h1>
        <p className="mt-1 text-sm text-ink-soft">{batches.length} batches · seats, status and dates</p>
      </div>

      {saved === "1" && (
        <div role="status" className="rounded-xl border border-success-600/20 bg-success-50 px-4 py-3 text-sm font-medium text-success-600">
          {m.admin.saved}
        </div>
      )}
      {error === "1" && (
        <div role="alert" className="rounded-xl border border-danger-600/20 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-600">
          {m.common.error}
        </div>
      )}

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-line bg-paper text-left text-xs uppercase tracking-wider text-ink-soft">
              <th className="px-5 py-3 font-medium">{m.admin.code}</th>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">{m.common.starts}</th>
              <th className="px-5 py-3 font-medium">{m.common.mode}</th>
              <th className="px-5 py-3 font-medium">{m.admin.booked}</th>
              <th className="px-5 py-3 font-medium">{m.common.status}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {batches.map((batch) => (
              <tr key={batch.id} className="hover:bg-paper/60">
                <td className="px-5 py-3 font-medium text-ink">{batch.code}</td>
                <td className="px-5 py-3">
                  <span className="block text-ink">{batch.name}</span>
                  <span className="block text-xs text-ink-soft">{batch.location ?? "—"} · {batch.language}</span>
                </td>
                <td className="px-5 py-3 text-ink-soft">{formatDate(batch.startDate, locale)}</td>
                <td className="px-5 py-3 text-ink-soft">{batch.mode.toLowerCase()}</td>
                <td className="px-5 py-3 text-ink-soft">
                  {batch.seatsBooked} / {batch.capacity}
                  <span className="block text-xs text-ink-soft">{batch._count.enrollments} enrolled</span>
                </td>
                <td className="px-5 py-3">
                  <form action={updateBatchStatusAction} className="flex items-center gap-2">
                    <input type="hidden" name="uiLocale" value={locale} />
                    <input type="hidden" name="batchId" value={batch.id} />
                    <Badge tone={statusTone[batch.status]}>{batch.status.toLowerCase()}</Badge>
                    <select
                      name="status"
                      defaultValue={batch.status}
                      className="h-8 rounded-lg border border-line bg-white px-2 text-xs text-ink"
                    >
                      {["PLANNED", "OPEN", "FULL", "RUNNING", "COMPLETED", "CANCELLED"].map((s) => (
                        <option key={s} value={s}>{s.toLowerCase()}</option>
                      ))}
                    </select>
                    <button className="rounded-lg border border-line px-2 py-1 text-xs font-medium text-ink hover:bg-paper">
                      {m.common.save}
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card>
        <CardBody className="space-y-4">
          <h2 className="text-base font-semibold text-ink">{m.admin.createBatch}</h2>
          <form action={createBatchAction} className="grid gap-4 sm:grid-cols-3">
            <input type="hidden" name="uiLocale" value={locale} />
            <Field label={m.admin.code}>
              <Input name="code" required minLength={2} maxLength={30} placeholder="BLR-OFF-04" />
            </Field>
            <Field label="Name" className="sm:col-span-2">
              <Input name="name" required minLength={2} maxLength={120} placeholder="Bengaluru Offline · Weekend batch" />
            </Field>
            <Field label={m.common.mode}>
              <Select name="mode" defaultValue="OFFLINE">
                <option value="OFFLINE">{m.common.offline}</option>
                <option value="ONLINE">{m.common.online}</option>
                <option value="HYBRID">{m.common.hybrid}</option>
              </Select>
            </Field>
            <Field label={m.common.starts}>
              <Input name="startDate" type="date" required />
            </Field>
            <Field label="End date (optional)">
              <Input name="endDate" type="date" />
            </Field>
            <Field label={m.admin.capacity}>
              <Input name="capacity" type="number" min={1} max={500} defaultValue={30} required />
            </Field>
            <Field label={m.common.language}>
              <Select name="language" defaultValue="en">
                <option value="en">{m.common.english}</option>
                <option value="kn">{m.common.kannada}</option>
              </Select>
            </Field>
            <Field label={m.common.status}>
              <Select name="status" defaultValue="OPEN">
                {["PLANNED", "OPEN", "FULL", "RUNNING", "COMPLETED", "CANCELLED"].map((s) => (
                  <option key={s} value={s}>{s.toLowerCase()}</option>
                ))}
              </Select>
            </Field>
            <Field label={m.common.venue} className="sm:col-span-2">
              <Input name="location" maxLength={200} placeholder="Nexora Lab, Bengaluru" />
            </Field>
            <div className="flex items-end">
              <SubmitButton pendingText={m.common.loading}>{m.admin.createBatch}</SubmitButton>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
