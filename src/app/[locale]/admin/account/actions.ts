"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/auth/guards";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { createSession, revokeAllSessions } from "@/lib/auth/session";
import { writeAudit } from "@/lib/audit";
import { emailSchema, phoneSchema, firstError } from "@/lib/validation";
import type { ActionState } from "@/lib/action-state";

async function clientMeta() {
  const h = await headers();
  return {
    ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() || null,
    userAgent: h.get("user-agent") ?? null,
  };
}

const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: emailSchema,
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  currentPassword: z.string().optional().or(z.literal("")),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    newPassword: z.string().min(8, "At least 8 characters").max(100),
    confirmPassword: z.string(),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export async function updateProfileAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = String(formData.get("locale") ?? "en");
  const user = await requireStaff(locale);

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    currentPassword: formData.get("currentPassword") ?? "",
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  const { name, email, phone, currentPassword } = parsed.data;
  if (phone) {
    const phoneOk = phoneSchema.safeParse(phone);
    if (!phoneOk.success) return { error: "Enter a valid Indian mobile number" };
  }

  const stored = await db.user.findUniqueOrThrow({
    where: { id: user.id },
    select: { email: true, name: true, phone: true, passwordHash: true },
  });
  const emailChanged = email !== stored.email;
  if (emailChanged) {
    if (!stored.passwordHash || !currentPassword || !(await verifyPassword(stored.passwordHash, currentPassword))) {
      return { error: "Enter your current password to change your login email." };
    }
    const existing = await db.user.findFirst({ where: { email, id: { not: user.id } }, select: { id: true } });
    if (existing) return { error: "That email is already used by another account." };
  }

  await db.user.update({ where: { id: user.id }, data: { name, email, phone: phone || null } });
  const { ip, userAgent } = await clientMeta();
  await writeAudit({
    actorId: user.id,
    actorRole: user.role,
    action: "user.self_profile_updated",
    entityType: "User",
    entityId: user.id,
    before: { name: stored.name, email: stored.email, phone: stored.phone },
    after: { name, email, phone: phone || null },
    ip,
    userAgent,
  });

  revalidatePath(`/${locale}/admin/account`);
  return { message: "profileUpdated" };
}

export async function changePasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = String(formData.get("locale") ?? "en");
  const user = await requireStaff(locale);

  const parsed = passwordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  const stored = await db.user.findUniqueOrThrow({
    where: { id: user.id },
    select: { passwordHash: true },
  });
  if (!stored.passwordHash || !(await verifyPassword(stored.passwordHash, parsed.data.currentPassword))) {
    return { error: "Your current password is incorrect." };
  }

  await db.user.update({
    where: { id: user.id },
    data: { passwordHash: await hashPassword(parsed.data.newPassword) },
  });
  const { ip, userAgent } = await clientMeta();
  await writeAudit({
    actorId: user.id,
    actorRole: user.role,
    action: "user.password_changed",
    entityType: "User",
    entityId: user.id,
    ip,
    userAgent,
  });

  await revokeAllSessions(user.id);
  await createSession(user.id, ip ?? undefined, userAgent ?? undefined);

  revalidatePath(`/${locale}/admin/account`);
  return { message: "passwordChanged" };
}
