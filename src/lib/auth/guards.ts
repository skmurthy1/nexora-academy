import type { Role } from "@prisma/client";
import { getCurrentUser, type SessionUser } from "./session";
import { redirect } from "next/navigation";

export const STAFF_ROLES: Role[] = ["OWNER", "COUNSELLOR", "TRAINER", "FINANCE"];

type Options = { roles?: Role[]; locale?: string; next?: string };

export async function requireUser(opts: Options = {}): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    const target = opts.locale ? `/${opts.locale}/login` : "/en/login";
    redirect(opts.next ? `${target}?next=${encodeURIComponent(opts.next)}` : target);
  }
  if (opts.roles && !opts.roles.includes(user.role)) {
    redirect(user.role === "STUDENT" ? `/${opts.locale ?? "en"}/portal` : `/${opts.locale ?? "en"}/admin`);
  }
  return user;
}

export async function requireStaff(locale: string) {
  return requireUser({ roles: STAFF_ROLES, locale });
}

export async function requireStudent(locale: string) {
  return requireUser({ roles: ["STUDENT"], locale });
}

export async function requireOwner(locale: string) {
  return requireUser({ roles: ["OWNER"], locale });
}

export function hasRole(user: SessionUser | null, roles: Role[]) {
  return !!user && roles.includes(user.role);
}
