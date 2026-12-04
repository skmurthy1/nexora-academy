"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { hashPassword } from "@/lib/auth/password";
import { requireOwner } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { writeAudit } from "@/lib/audit";
import { staffSchema } from "@/lib/validation";

export async function createStaffAction(formData: FormData) {
  const locale = String(formData.get("uiLocale") ?? "en");
  const owner = await requireOwner(locale);

  const parsed = staffSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    role: formData.get("role"),
    password: formData.get("password"),
  });
  if (!parsed.success) redirect(`/${locale}/admin/staff?error=1`);

  const existing = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) redirect(`/${locale}/admin/staff?error=exists`);

  const user = await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      role: parsed.data.role,
      passwordHash: await hashPassword(parsed.data.password),
      emailVerifiedAt: new Date(),
    },
  });
  await writeAudit({
    actorId: owner.id,
    actorRole: owner.role,
    action: "staff.created",
    entityType: "User",
    entityId: user.id,
    after: { email: user.email, role: user.role },
  });

  revalidatePath(`/${locale}/admin/staff`);
  redirect(`/${locale}/admin/staff?saved=1`);
}

export async function toggleStaffAction(formData: FormData) {
  const locale = String(formData.get("uiLocale") ?? "en");
  const owner = await requireOwner(locale);
  const staffId = String(formData.get("staffId") ?? "");
  if (!staffId || staffId === owner.id) redirect(`/${locale}/admin/staff`);

  const target = await db.user.findUnique({ where: { id: staffId } });
  if (!target || target.role === "STUDENT") redirect(`/${locale}/admin/staff?error=1`);

  await db.user.update({ where: { id: staffId }, data: { isActive: !target.isActive } });
  await writeAudit({
    actorId: owner.id,
    actorRole: owner.role,
    action: target.isActive ? "staff.deactivated" : "staff.activated",
    entityType: "User",
    entityId: staffId,
    before: { isActive: target.isActive },
    after: { isActive: !target.isActive },
  });

  revalidatePath(`/${locale}/admin/staff`);
  redirect(`/${locale}/admin/staff?saved=1`);
}

export async function resetStaffPasswordAction(formData: FormData) {
  const locale = String(formData.get("uiLocale") ?? "en");
  const owner = await requireOwner(locale);
  const staffId = String(formData.get("staffId") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!staffId || password.length < 8) redirect(`/${locale}/admin/staff?error=1`);

  const target = await db.user.findUnique({ where: { id: staffId } });
  if (!target || target.role === "STUDENT") redirect(`/${locale}/admin/staff?error=1`);

  await db.user.update({ where: { id: staffId }, data: { passwordHash: await hashPassword(password) } });
  await writeAudit({
    actorId: owner.id,
    actorRole: owner.role,
    action: "staff.password_reset",
    entityType: "User",
    entityId: staffId,
  });

  revalidatePath(`/${locale}/admin/staff`);
  redirect(`/${locale}/admin/staff?saved=1`);
}
