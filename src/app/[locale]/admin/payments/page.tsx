import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/auth/guards";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";
import { formatDate, formatDateTime, inr } from "@/lib/utils";
import { Badge, Alert } from "@/components/ui/card";
import { verifyPaymentAction, rejectPaymentAction, refundPaymentAction, resendWelcomeAction } from "./actions";
import { issueReceiptAction } from "../finance/actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Payments — Admin", robots: { index: false } };

const notes: Record<string, { tone: "success" | "danger" | "warn"; text: string }> = {
  verified: { tone: "success", text: "Payment verified. Student account activated and welcome email queued." },
  waitlisted: { tone: "warn", text: "Payment verified. The batch was full, so the student was placed on the waitlist." },
  rejected: { tone: "warn", text: "Payment rejected. The applicant can resubmit corrected details." },
  refunded: { tone: "warn", text: "Payment refunded. Portal access revoked and seat freed." },
  "welcome-resent": { tone: "success", text: "Welcome email with a fresh password link was sent to the student." },
  reason: { tone: "danger", text: "Add a short reason (at least 3 characters)." },
  error: { tone: "danger", text: "That action could not be completed. Check the status and try again." },
};

export default async function AdminPaymentsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ note?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const staff = await requireStaff(locale);
  const { note } = await searchParams;
  const m = getMessages(locale);

  const [toVerify, awaitingProof, verified] = await Promise.all([
    db.payment.findMany({
      where: { status: "PROOF_SUBMITTED" },
      include: { application: { include: { batch: true } }, proofFile: true },
      orderBy: { submittedAt: "asc" },
    }),
    db.payment.findMany({
      where: { status: { in: ["PENDING_PAYMENT", "REJECTED"] } },
      include: { application: { include: { batch: true } } },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    db.payment.findMany({
      where: { status: "VERIFIED" },
      include: { application: true, receipt: true },
      orderBy: { verifiedAt: "desc" },
      take: 15,
    }),
  ]);

  const canRefund = staff.role === "OWNER" || staff.role === "FINANCE";

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold tracking-tight text-ink">{m.admin.payments}</h1>
        <p className="text-xs text-ink-soft">{toVerify.length} to verify</p>
      </div>

      {note && notes[note] ? <Alert tone={notes[note].tone}>{notes[note].text}</Alert> : null}

      <section>
        <h2 className="mb-3 text-sm font-semibold text-ink">{m.admin.queues}</h2>
        {toVerify.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-white px-5 py-10 text-center text-sm text-ink-soft">
            {m.admin.noRows}
          </div>
        ) : (
          <div className="space-y-3">
            {toVerify.map((p) => (
              <div key={p.id} className="rounded-2xl border border-line bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">{p.application.fullName}</p>
                    <p className="text-xs text-ink-soft">
                      {p.application.email} · {p.application.phone}
                    </p>
                    <p className="mt-1 font-mono text-xs text-ink-soft">
                      {p.reference} · UTR {p.utrNumber ?? "—"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-ink">{inr(p.amountPaise)}</p>
                    <p className="text-[11px] text-ink-soft">{formatDateTime(p.submittedAt ?? p.createdAt, locale)}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {p.proofFile ? (
                    <a
                      href={`/api/files/${p.proofFile.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink hover:bg-paper"
                    >
                      {m.admin.viewProof}
                    </a>
                  ) : null}
                  <Badge tone="neutral">{p.application.batch?.name ?? m.applyPage.noBatch}</Badge>
                  <Badge tone="neutral">{p.application.mode.toLowerCase()}</Badge>
                  <form action={verifyPaymentAction} className="ml-auto">
                    <input type="hidden" name="locale" value={locale} />
                    <input type="hidden" name="paymentId" value={p.id} />
                    <button className="rounded-lg bg-success-600 px-4 py-1.5 text-xs font-semibold text-[#fff] hover:bg-success-600/90">
                      {m.admin.verify}
                    </button>
                  </form>
                </div>

                <details className="mt-3">
                  <summary className="cursor-pointer text-xs text-ink-soft hover:text-ink">{m.admin.reject}…</summary>
                  <form action={rejectPaymentAction} className="mt-2 flex flex-wrap items-center gap-2">
                    <input type="hidden" name="locale" value={locale} />
                    <input type="hidden" name="paymentId" value={p.id} />
                    <input
                      name="reason"
                      required
                      minLength={3}
                      maxLength={300}
                      placeholder={m.admin.reason}
                      className="h-9 flex-1 rounded-lg border border-line px-3 text-xs outline-none focus:border-brand-400"
                    />
                    <button className="rounded-lg border border-danger-600/30 bg-danger-50 px-3 py-1.5 text-xs font-semibold text-danger-600 hover:bg-danger-50/70">
                      {m.admin.reject}
                    </button>
                  </form>
                </details>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold text-ink">{m.admin.applications}</h2>
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-paper text-xs uppercase tracking-wider text-ink-soft">
              <tr>
                <th className="px-4 py-3 font-medium">{m.admin.applicant}</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">{m.admin.utr}</th>
                <th className="px-4 py-3 font-medium">{m.common.status}</th>
                <th className="hidden px-4 py-3 font-medium md:table-cell">{m.common.date}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {awaitingProof.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-ink-soft">
                    {m.admin.noRows}
                  </td>
                </tr>
              ) : null}
              {awaitingProof.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink">{p.application.fullName}</p>
                    <p className="font-mono text-[11px] text-ink-soft">{p.reference}</p>
                  </td>
                  <td className="hidden px-4 py-3 font-mono text-xs text-ink-soft sm:table-cell">{p.utrNumber ?? "—"}</td>
                  <td className="px-4 py-3">
                    <Badge tone={p.status === "REJECTED" ? "danger" : "neutral"}>
                      {p.status === "REJECTED" ? m.common.rejected : m.common.pending}
                    </Badge>
                    {p.status === "REJECTED" && p.rejectionReason ? (
                      <p className="mt-1 max-w-[22ch] truncate text-[11px] text-ink-soft">{p.rejectionReason}</p>
                    ) : null}
                  </td>
                  <td className="hidden px-4 py-3 text-xs text-ink-soft md:table-cell">{formatDate(p.createdAt, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold text-ink">{m.common.verified}</h2>
        <div className="space-y-2">
          {verified.length === 0 ? <p className="text-sm text-ink-soft">{m.admin.noRows}</p> : null}
          {verified.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3">
              <div>
                <p className="text-sm font-medium text-ink">{p.application.fullName}</p>
                <p className="font-mono text-[11px] text-ink-soft">
                  {p.reference} · {formatDate(p.verifiedAt ?? p.createdAt, locale)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-ink">{inr(p.amountPaise)}</span>
                {p.receipt ? (
                  p.receipt.pdfFileId ? (
                    <a
                      className="text-xs font-medium text-brand-700 underline underline-offset-2"
                      href={`/api/files/${p.receipt.pdfFileId}`}
                    >
                      {p.receipt.number}
                    </a>
                  ) : (
                    <form action={issueReceiptAction}>
                      <input type="hidden" name="uiLocale" value={locale} />
                      <input type="hidden" name="receiptId" value={p.receipt.id} />
                      <button className="text-xs font-medium text-brand-700 underline underline-offset-2">
                        {m.admin.issueReceipt}
                      </button>
                    </form>
                  )
                ) : null}
                <form action={resendWelcomeAction}>
                  <input type="hidden" name="uiLocale" value={locale} />
                  <input type="hidden" name="paymentId" value={p.id} />
                  <button className="text-xs font-medium text-brand-700 underline underline-offset-2">
                    {m.admin.resendWelcome}
                  </button>
                </form>
                {canRefund ? (
                  <details>
                    <summary className="cursor-pointer text-xs text-ink-soft hover:text-ink">{m.admin.refund}…</summary>
                    <form action={refundPaymentAction} className="mt-2 flex items-center gap-2">
                      <input type="hidden" name="locale" value={locale} />
                      <input type="hidden" name="paymentId" value={p.id} />
                      <input
                        name="reason"
                        required
                        minLength={3}
                        maxLength={300}
                        placeholder={m.admin.reason}
                        className="h-8 w-48 rounded-lg border border-line px-2 text-xs outline-none focus:border-brand-400"
                      />
                      <button className="rounded-lg border border-danger-600/30 bg-danger-50 px-3 py-1 text-xs font-semibold text-danger-600">
                        {m.admin.refund}
                      </button>
                    </form>
                  </details>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
