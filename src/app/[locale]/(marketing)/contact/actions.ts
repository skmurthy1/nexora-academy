"use server";

import { headers } from "next/headers";
import { db } from "@/lib/db";
import { leadSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import type { ActionState } from "@/lib/action-state";

export async function submitLead(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (formData.get("company")) return { message: "ok" };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`lead:${ip}`, 5, 60 * 60 * 1000).ok) {
    return { error: "Too many enquiries from this connection. Please WhatsApp us instead." };
  }

  const parsed = leadSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    track: formData.get("track") || undefined,
    message: formData.get("message"),
    source: "website-contact",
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
  await db.lead.create({
    data: {
      name: v.name,
      email: v.email,
      phone: v.phone,
      city: v.city || null,
      track: v.track ?? null,
      message: v.message || null,
      source: v.source,
    },
  });

  return { message: "ok" };
}
