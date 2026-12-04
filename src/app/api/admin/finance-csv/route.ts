import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { db } from "@/lib/db";

const STAFF = ["OWNER", "COUNSELLOR", "TRAINER", "FINANCE"];

function csvCell(value: string | number | null | undefined) {
  const text = value === null || value === undefined ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function inr(paise: number) {
  return (paise / 100).toFixed(2);
}

function istDate(value: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(value);
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!STAFF.includes(user.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const receipts = await db.receipt.findMany({
    include: { payment: { include: { application: { include: { program: true } } } } },
    orderBy: { issuedAt: "asc" },
  });

  const header = [
    "receipt_no",
    "issued_on",
    "student",
    "email",
    "phone",
    "program",
    "payment_reference",
    "utr",
    "taxable_inr",
    "cgst_inr",
    "sgst_inr",
    "igst_inr",
    "total_inr",
    "payment_status",
  ];
  const lines = [header.join(",")];
  for (const r of receipts) {
    lines.push(
      [
        r.number,
        istDate(r.issuedAt),
        r.payment.application.fullName,
        r.payment.application.email,
        r.payment.application.phone,
        r.payment.application.program.titleEn,
        r.payment.reference,
        r.payment.utrNumber ?? "",
        inr(r.taxablePaise),
        inr(r.cgstPaise),
        inr(r.sgstPaise),
        inr(r.igstPaise),
        inr(r.totalPaise),
        r.payment.status,
      ]
        .map(csvCell)
        .join(","),
    );
  }

  const filename = `nexora-finance-${istDate(new Date())}.csv`;
  return new NextResponse(`\uFEFF${lines.join("\n")}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
