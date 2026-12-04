"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { applicationSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { generatePaymentReference } from "@/lib/payments/reference";
import type { ActionState } from "@/lib/action-state";

export async function createApplication(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = (formData.get("locale") as string) || "en";
  if (formData.get("company")) return { message: "ok" };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`apply:${ip}`, 10, 24 * 60 * 60 * 1000).ok) {
    return { error: "Too many applications from this connection. Please contact us on WhatsApp." };
  }

  if (!formData.get("agree")) {
    return { fieldErrors: { agree: "Please confirm you understand the fee and refund policy." } };
  }

  const parsed = applicationSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    track: formData.get("track"),
    mode: formData.get("mode"),
    batchId: formData.get("batchId"),
    refCode: formData.get("refCode"),
    notes: formData.get("notes"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { error: "Please fix the highlighted fields.", fieldErrors };
  }
  const v = parsed.data;

  const program = await db.program.findFirst({ where: { isActive: true }, orderBy: { createdAt: "asc" } });
  if (!program) return { error: "Applications are not open yet. Please contact us." };

  let batchId: string | null = null;
  if (v.batchId) {
    const batch = await db.batch.findUnique({ where: { id: v.batchId } });
    if (!batch || !["OPEN", "PLANNED"].includes(batch.status)) {
      return { fieldErrors: { batchId: "That batch is no longer open. Choose another." } };
    }
    batchId = batch.id;
  }

  const existing = await db.application.findFirst({
    where: { email: v.email, status: { notIn: ["CANCELLED", "REJECTED"] } },
    orderBy: { createdAt: "desc" },
  });
  if (existing) {
    redirect(`/${locale}/pay/${existing.paymentReference}`);
  }

  const reference = generatePaymentReference();

  await db.$transaction(async (tx) => {
    const lead = await tx.lead.create({
      data: {
        name: v.fullName,
        email: v.email,
        phone: v.phone,
        city: v.city,
        track: v.track,
        source: "website-application",
        message: v.notes || null,
      },
    });
    await tx.application.create({
      data: {
        programId: program.id,
        leadId: lead.id,
        fullName: v.fullName,
        email: v.email,
        phone: v.phone,
        city: v.city,
        track: v.track,
        mode: v.mode,
        batchId,
        paymentReference: reference,
        refCode: v.refCode || null,
        notes: v.notes || null,
        status: "AWAITING_PAYMENT",
        payments: {
          create: { reference, amountPaise: program.pricePaise, status: "PENDING_PAYMENT" },
        },
      },
    });
  });

  redirect(`/${locale}/pay/${reference}`);
}
