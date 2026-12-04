import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/auth/guards";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";
import { db } from "@/lib/db";
import { formatDate, inr } from "@/lib/utils";
import { Alert, Badge, Card, Stat } from "@/components/ui/card";
import { issueReceiptAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Finance — Admin", robots: { index: false } };

export default async function AdminFinancePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  await requireStaff(locale);
  const { error } = await searchParams;
  const m = getMessages(locale);

  const [receipts, totals, refunds] = await Promise.all([
    db.receipt.findMany({
      include: { payment: { include: { application: true } }, pdfFile: true },
      orderBy: { issuedAt: "desc" },
      take: 100,
    }),
    db.receipt.aggregate({
      _sum: { totalPaise: true, taxablePaise: true, cgstPaise: true, sgstPaise: true, igstPaise: true },
      _count: { _all: true },
    }),
    db.payment.aggregate({
      where: { status: "REFUNDED" },
      _sum: { amountPaise: true },
      _count: { _all: true },
    }),
  ]);

  const sum = totals._sum;
  const gstTotal = (sum.cgstPaise ?? 0) + (sum.sgstPaise ?? 0) + (sum.igstPaise ?? 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="h2">{m.admin.financeTitle}</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {totals._count._all} receipts · GST-inclusive collections
          </p>
        </div>
        <a
          href="/api/admin/finance-csv"
          className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-paper"
        >
          {m.admin.exportCsv}
        </a>
      </div>

      {error === "1" && <Alert tone="danger">{m.common.error}</Alert>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label={m.admin.totalCollected} value={inr(sum.totalPaise ?? 0)} hint={`${totals._count._all} receipts`} />
        <Stat label="Taxable value" value={inr(sum.taxablePaise ?? 0)} hint="Net of GST" />
        <Stat label={m.admin.gstCollected} value={inr(gstTotal)} hint="CGST + SGST" />
        <Stat
          label={m.common.refunded}
          value={inr(refunds._sum.amountPaise ?? 0)}
          hint={`${refunds._count._all} refunds`}
        />
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead>
            <tr className="border-b border-line bg-paper text-left text-xs uppercase tracking-wider text-ink-soft">
              <th className="px-5 py-3 font-medium">{m.admin.receipt}</th>
              <th className="px-5 py-3 font-medium">{m.common.date}</th>
              <th className="px-5 py-3 font-medium">{m.admin.student}</th>
              <th className="px-5 py-3 font-medium">GST</th>
              <th className="px-5 py-3 font-medium">{m.common.amount}</th>
              <th className="px-5 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {receipts.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-ink-soft">
                  {m.admin.noRows}
                </td>
              </tr>
            ) : null}
            {receipts.map((receipt) => (
              <tr key={receipt.id} className="hover:bg-paper/60">
                <td className="px-5 py-3 font-mono text-xs text-ink">{receipt.number}</td>
                <td className="px-5 py-3 text-ink-soft">{formatDate(receipt.issuedAt, locale)}</td>
                <td className="px-5 py-3">
                  <span className="block text-ink">{receipt.payment.application.fullName}</span>
                  <span className="block text-xs text-ink-soft">{receipt.payment.application.email}</span>
                </td>
                <td className="px-5 py-3 text-ink-soft">
                  {inr(receipt.cgstPaise + receipt.sgstPaise + receipt.igstPaise)}
                </td>
                <td className="px-5 py-3">
                  <span className="font-medium text-ink">{inr(receipt.totalPaise)}</span>
                  {receipt.payment.status === "REFUNDED" ? (
                    <Badge tone="danger" className="ml-2">
                      {m.common.refunded}
                    </Badge>
                  ) : null}
                </td>
                <td className="px-5 py-3 text-right">
                  {receipt.pdfFileId ? (
                    <a
                      className="text-xs font-medium text-brand-700 underline underline-offset-2"
                      href={`/api/files/${receipt.pdfFileId}`}
                    >
                      {m.common.download}
                    </a>
                  ) : (
                    <form action={issueReceiptAction}>
                      <input type="hidden" name="uiLocale" value={locale} />
                      <input type="hidden" name="receiptId" value={receipt.id} />
                      <button className="text-xs font-medium text-brand-700 underline underline-offset-2">
                        {m.admin.issueReceipt}
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
