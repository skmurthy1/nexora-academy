"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/auth/guards";
import { issueReceiptPdf } from "@/lib/documents/receipt";

export async function issueReceiptAction(formData: FormData) {
  const locale = String(formData.get("uiLocale") ?? "en");
  const staff = await requireStaff(locale);
  const receiptId = String(formData.get("receiptId") ?? "");
  if (!receiptId) redirect(`/${locale}/admin/finance?error=1`);

  const file = await issueReceiptPdf(receiptId, { id: staff.id, role: staff.role });
  if (!file) redirect(`/${locale}/admin/finance?error=1`);
  redirect(`/api/files/${file.id}`);
}
