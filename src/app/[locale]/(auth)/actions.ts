"use server";

import { createHash, randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/auth/password";
import { hashPassword } from "@/lib/auth/password";
import { createSession, destroySession, revokeAllSessions } from "@/lib/auth/session";
import { loginSchema, registerSchema, firstError } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { sendEmail, emailLayout } from "@/lib/email";
import { env } from "@/lib/env";
import type { ActionState } from "@/lib/action-state";

async function clientMeta() {
  const h = await headers();
  return {
    ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() || null,
    userAgent: h.get("user-agent") ?? null,
  };
}

function safeNext(next: string | null, fallback: string) {
  if (next && next.startsWith("/") && !next.startsWith("//")) return next;
  return fallback;
}

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = (formData.get("locale") as string) || "en";
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "Enter your email and password." };
  }

  const { ip, userAgent } = await clientMeta();
  const limit = rateLimit(`login:${ip}:${parsed.data.email}`, 5, 15 * 60 * 1000);
  if (!limit.ok) {
    return { error: "Too many attempts. Try again in a few minutes." };
  }

  const user = await db.user.findUnique({ where: { email: parsed.data.email } });
  const valid = user?.passwordHash ? await verifyPassword(user.passwordHash, parsed.data.password) : false;
  if (!user || !valid) {
    return { error: "Email or password is incorrect." };
  }
  if (!user.isActive) {
    return { error: "This account is disabled. Contact us." };
  }

  await createSession(user.id, ip ?? undefined, userAgent ?? undefined);
  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });

  const fallback = user.role === "STUDENT" ? `/${locale}/portal` : `/${locale}/admin`;
  redirect(safeNext(formData.get("next") as string | null, fallback));
}

export async function logoutAction(formData: FormData) {
  const locale = (formData.get("locale") as string) || "en";
  await destroySession();
  redirect(`/${locale}`);
}

export async function registerAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = (formData.get("locale") as string) || "en";
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    city: formData.get("city") || "",
    password: formData.get("password"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) {
    return { error: firstError(parsed.error) };
  }

  const { ip, userAgent } = await clientMeta();
  if (!rateLimit(`register:${ip}`, 10, 60 * 60 * 1000).ok) {
    return { error: "Too many attempts. Try again in a few minutes." };
  }

  const existing = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) {
    return { error: "An account with this email already exists. Log in instead." };
  }

  const user = await db.user.create({
    data: {
      email: parsed.data.email,
      name: parsed.data.name,
      phone: parsed.data.phone,
      city: parsed.data.city || null,
      role: "STUDENT",
      locale,
      passwordHash: await hashPassword(parsed.data.password),
      emailVerifiedAt: new Date(),
      lastLoginAt: new Date(),
    },
  });
  await createSession(user.id, ip ?? undefined, userAgent ?? undefined);

  await sendEmail({
    to: user.email,
    template: "welcome-signup",
    dedupeKey: `signup:${user.id}`,
    subject: "Welcome to Nexora Academy — next step",
    html: emailLayout({
      title: "Welcome to Nexora Academy",
      body: `<p>Hi ${user.name.split(" ")[0]},</p><p>Your account is ready. To join a batch, complete the application and the ₹5,000 payment. A counsellor verifies payments within one working day.</p>`,
      cta: { label: "Complete your application", url: `${env.appUrl}/${locale}/apply` },
    }),
  });

  redirect(`/${locale}/apply`);
}

export async function requestPasswordReset(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = (formData.get("locale") as string) || "en";
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const { ip } = await clientMeta();
  if (!rateLimit(`reset:${ip}`, 5, 60 * 60 * 1000).ok) {
    return { error: "Too many requests. Please wait and try again." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }

  const user = await db.user.findUnique({ where: { email } });
  if (user && user.isActive) {
    const token = randomBytes(32).toString("base64url");
    await db.passwordResetToken.create({
      data: {
        tokenHash: createHash("sha256").update(token).digest("hex"),
        userId: user.id,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      },
    });
    await sendEmail({
      to: user.email,
      template: "password-reset",
      subject: "Reset your Nexora Academy password",
      html: emailLayout({
        title: "Reset your password",
        body: `<p>Hi ${user.name.split(" ")[0]},</p><p>Use the button below to choose a new password. This link is valid for one hour. If you did not ask for this, you can ignore this email.</p>`,
        cta: { label: "Choose a new password", url: `${env.appUrl}/${locale}/reset-password/${token}` },
      }),
    });
  }

  return { message: "If that email is registered, a reset link is on its way." };
}

export async function resetPasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = (formData.get("locale") as string) || "en";
  const token = String(formData.get("token") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (password !== confirm) return { error: "Passwords do not match." };

  const record = await db.passwordResetToken.findUnique({
    where: { tokenHash: createHash("sha256").update(token).digest("hex") },
  });
  if (!record || record.usedAt || record.expiresAt < new Date()) {
    return { error: "This reset link is invalid or expired. Request a new one." };
  }

  await db.$transaction([
    db.user.update({ where: { id: record.userId }, data: { passwordHash: await hashPassword(password) } }),
    db.passwordResetToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
  ]);
  await revokeAllSessions(record.userId);
  redirect(`/${locale}/login?reset=1`);
}
