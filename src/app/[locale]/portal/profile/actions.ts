"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { db } from "@/lib/db";
import { phoneSchema } from "@/lib/validation";

const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: phoneSchema.optional().or(z.literal("")),
  city: z.string().trim().max(60).optional().or(z.literal("")),
  preferredLocale: z.enum(["en", "kn"]),
});

export async function updateProfileAction(formData: FormData) {
  const ui = String(formData.get("uiLocale") ?? "en");
  const user = await getCurrentUser();
  if (!user || user.role !== "STUDENT") redirect(`/${ui}/login`);

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    preferredLocale: formData.get("preferredLocale"),
  });
  if (!parsed.success) redirect(`/${ui}/portal/profile?error=1`);

  const { name, phone, city, preferredLocale } = parsed.data;
  await db.user.update({
    where: { id: user.id },
    data: { name, phone: phone || null, city: city || null, locale: preferredLocale },
  });
  revalidatePath(`/${ui}/portal/profile`);
  redirect(`/${ui}/portal/profile?saved=1`);
}

const passwordSchema = z.object({
  current: z.string().min(1),
  next: z.string().min(8, "At least 8 characters").max(100),
  confirm: z.string(),
});

export async function changePasswordAction(formData: FormData) {
  const ui = String(formData.get("uiLocale") ?? "en");
  const user = await getCurrentUser();
  if (!user || user.role !== "STUDENT") redirect(`/${ui}/login`);

  const parsed = passwordSchema.safeParse({
    current: formData.get("current"),
    next: formData.get("next"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success || parsed.data.next !== parsed.data.confirm) {
    redirect(`/${ui}/portal/profile?pw=invalid`);
  }

  const row = await db.user.findUniqueOrThrow({ where: { id: user.id } });
  if (!row.passwordHash || !(await verifyPassword(row.passwordHash, parsed.data.current))) {
    redirect(`/${ui}/portal/profile?pw=wrong`);
  }

  await db.user.update({
    where: { id: user.id },
    data: { passwordHash: await hashPassword(parsed.data.next) },
  });
  redirect(`/${ui}/portal/profile?pw=changed`);
}
