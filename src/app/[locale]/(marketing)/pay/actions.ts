"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { submitProof } from "@/lib/payments/activation";
import { proofSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import type { ActionState } from "@/lib/action-state";

const errorText: Record<string, string> = {
  PAYMENT_NOT_FOUND: "We could not find this payment reference.",
  PAYMENT_CLOSED: "This payment is already verified or closed. Check your email for the next step.",
};

export async function submitProofAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = (formData.get("locale") as string) || "en";
  const reference = String(formData.get("reference") ?? "");

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`proof:${ip}:${reference}`, 6, 60 * 60 * 1000).ok) {
    return { error: "Too many upload attempts. Please wait an hour or WhatsApp us." };
  }

  const parsed = proofSchema.safeParse({ reference, utr: formData.get("utr") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the UTR and try again." };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { fieldErrors: { file: "Upload a screenshot or PDF of the payment." } };
  }

  const result = await submitProof({ reference: parsed.data.reference, utr: parsed.data.utr, file });
  if (!result.ok) {
    return { error: errorText[result.error] ?? result.error };
  }
  redirect(`/${locale}/pay/${parsed.data.reference}?submitted=1`);
}
