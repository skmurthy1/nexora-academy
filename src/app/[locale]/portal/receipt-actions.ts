"use server";

import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { issueReceiptPdf } from "@/lib/documents/receipt";

export async function downloadReceiptAction(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const user = await requireStudent(locale);
  const receiptId = String(formData.get("receiptId") ?? "");
  if (!receiptId) redirect(`/${locale}/portal`);

  const receipt = await db.receipt.findUnique({
    where: { id: receiptId },
    include: { enrollment: true },
  });
  if (!receipt || receipt.enrollment?.userId !== user.id) redirect(`/${locale}/portal`);

  const file = await issueReceiptPdf(receipt.id, { id: user.id, role: user.role });
  if (!file) redirect(`/${locale}/portal`);
  redirect(`/api/files/${file.id}`);
}
