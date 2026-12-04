"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { verifyPayment, rejectPayment, refundPayment, resendWelcome } from "@/lib/payments/activation";

const ALLOWED = ["OWNER", "COUNSELLOR", "FINANCE"] as const;

async function requireFinanceActor(locale: string) {
  const user = await getCurrentUser();
  if (!user || !ALLOWED.includes(user.role as (typeof ALLOWED)[number])) {
    redirect(`/${locale}/login`);
  }
  return user;
}

function back(locale: string, note: string) {
  revalidatePath(`/${locale}/admin/payments`);
  revalidatePath(`/${locale}/admin`);
  redirect(`/${locale}/admin/payments?note=${note}`);
}

export async function verifyPaymentAction(formData: FormData) {
  const locale = (formData.get("locale") as string) || "en";
  const actor = await requireFinanceActor(locale);
  const paymentId = String(formData.get("paymentId") ?? "");
  const result = await verifyPayment({ paymentId, actorId: actor.id, actorRole: actor.role });
  back(locale, result.ok ? (result.waitlisted ? "waitlisted" : "verified") : "error");
}

export async function rejectPaymentAction(formData: FormData) {
  const locale = (formData.get("locale") as string) || "en";
  const actor = await requireFinanceActor(locale);
  const paymentId = String(formData.get("paymentId") ?? "");
  const reason = String(formData.get("reason") ?? "").trim();
  if (reason.length < 3) back(locale, "reason");
  const result = await rejectPayment({ paymentId, reason, actorId: actor.id, actorRole: actor.role });
  back(locale, result.ok ? "rejected" : "error");
}

export async function resendWelcomeAction(formData: FormData) {
  const locale = (formData.get("uiLocale") as string) || "en";
  const actor = await requireFinanceActor(locale);
  const paymentId = String(formData.get("paymentId") ?? "");
  const result = await resendWelcome({ paymentId, actorId: actor.id, actorRole: actor.role });
  back(locale, result.ok ? "welcome-resent" : "error");
}

export async function refundPaymentAction(formData: FormData) {
  const locale = (formData.get("locale") as string) || "en";
  const actor = await requireFinanceActor(locale);
  if (actor.role !== "OWNER" && actor.role !== "FINANCE") back(locale, "error");
  const paymentId = String(formData.get("paymentId") ?? "");
  const reason = String(formData.get("reason") ?? "").trim();
  if (reason.length < 3) back(locale, "reason");
  const result = await refundPayment({ paymentId, reason, actorId: actor.id, actorRole: actor.role });
  back(locale, result.ok ? "refunded" : "error");
}
