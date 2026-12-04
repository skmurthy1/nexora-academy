"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireOwner } from "@/lib/auth/guards";
import { writeAudit } from "@/lib/audit";
import { getAppSettings, saveAppSettings } from "@/lib/settings";
import { settingsSchema, firstError } from "@/lib/validation";

export async function saveSettingsAction(formData: FormData) {
  const locale = String(formData.get("uiLocale") ?? "en");
  const owner = await requireOwner(locale);

  const parsed = settingsSchema.safeParse({
    upiId: formData.get("upiId"),
    payeeName: formData.get("payeeName"),
    supportPhone: formData.get("supportPhone"),
    whatsappUrl: formData.get("whatsappUrl"),
    gstin: formData.get("gstin"),
    legalName: formData.get("legalName"),
    address: formData.get("address"),
    gstRate: formData.get("gstRate"),
    price: formData.get("price"),
    bankAccountName: formData.get("bankAccountName"),
    bankName: formData.get("bankName"),
    bankBranch: formData.get("bankBranch") ?? "",
    bankAccountNumber: formData.get("bankAccountNumber"),
    bankIfsc: formData.get("bankIfsc"),
  });
  if (!parsed.success) {
    redirect(`/${locale}/admin/settings?error=${encodeURIComponent(firstError(parsed.error))}`);
  }

  const { price, ...rest } = parsed.data;
  const before = await getAppSettings();
  const next = await saveAppSettings({ ...rest, pricePaise: Math.round(price * 100) }, owner.id);

  await writeAudit({
    actorId: owner.id,
    actorRole: owner.role,
    action: "settings.updated",
    entityType: "Setting",
    entityId: "app",
    before: before as unknown as Record<string, unknown>,
    after: next as unknown as Record<string, unknown>,
  });

  revalidatePath(`/${locale}/admin/settings`);
  for (const page of ["", "/pay", "/pricing", "/apply"]) {
    revalidatePath(`/${locale}${page}`);
  }
  redirect(`/${locale}/admin/settings?saved=1`);
}
