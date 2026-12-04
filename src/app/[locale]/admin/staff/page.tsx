import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireOwner } from "@/lib/auth/guards";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";
import { db } from "@/lib/db";
import { formatDateTime } from "@/lib/utils";
import { Alert, Badge, Card, CardBody } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { createStaffAction, resetStaffPasswordAction, toggleStaffAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Staff — Admin", robots: { index: false } };

const roles = ["OWNER", "COUNSELLOR", "TRAINER", "FINANCE"] as const;

export default async function AdminStaffPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const owner = await requireOwner(locale);
  const { saved, error } = await searchParams;
  const m = getMessages(locale);

  const staff = await db.user.findMany({
    where: { role: { not: "STUDENT" } },
    orderBy: [{ createdAt: "asc" }],
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="h2">{m.admin.staff}</h1>
        <p className="mt-1 text-sm text-ink-soft">{staff.length} team members · owner-only</p>
      </div>

      {saved === "1" && <Alert tone="success">{m.admin.saved}</Alert>}
      {error === "exists" && <Alert tone="danger">A user with that email already exists.</Alert>}
      {error === "1" && <Alert tone="danger">{m.common.error}</Alert>}

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-line bg-paper text-left text-xs uppercase tracking-wider text-ink-soft">
              <th className="px-5 py-3 font-medium">{m.common.name}</th>
              <th className="px-5 py-3 font-medium">{m.admin.role}</th>
              <th className="px-5 py-3 font-medium">{m.common.status}</th>
              <th className="px-5 py-3 font-medium">{m.admin.lastLogin}</th>
              <th className="px-5 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {staff.map((member) => (
              <tr key={member.id} className="align-top hover:bg-paper/60">
                <td className="px-5 py-3">
                  <span className="block font-medium text-ink">{member.name}</span>
                  <span className="block text-xs text-ink-soft">{member.email}</span>
                </td>
                <td className="px-5 py-3">
                  <Badge tone={member.role === "OWNER" ? "brand" : "neutral"}>{member.role.toLowerCase()}</Badge>
                </td>
                <td className="px-5 py-3">
                  <Badge tone={member.isActive ? "success" : "danger"}>
                    {member.isActive ? m.common.active : m.admin.inactive}
                  </Badge>
                </td>
                <td className="px-5 py-3 text-xs text-ink-soft">
                  {member.lastLoginAt ? formatDateTime(member.lastLoginAt, locale) : "—"}
                </td>
                <td className="px-5 py-3">
                  {member.id === owner.id ? (
                    <span className="text-xs text-ink-soft">you</span>
                  ) : (
                    <div className="flex flex-col items-end gap-2">
                      <form action={toggleStaffAction}>
                        <input type="hidden" name="uiLocale" value={locale} />
                        <input type="hidden" name="staffId" value={member.id} />
                        <button className="rounded-lg border border-line px-3 py-1 text-xs font-medium text-ink hover:bg-paper">
                          {member.isActive ? m.admin.deactivate : m.admin.activate}
                        </button>
                      </form>
                      <details>
                        <summary className="cursor-pointer text-xs text-ink-soft hover:text-ink">Reset password…</summary>
                        <form action={resetStaffPasswordAction} className="mt-2 flex items-center gap-2">
                          <input type="hidden" name="uiLocale" value={locale} />
                          <input type="hidden" name="staffId" value={member.id} />
                          <input
                            name="password"
                            required
                            minLength={8}
                            maxLength={100}
                            placeholder="New password"
                            className="h-8 w-44 rounded-lg border border-line px-2 text-xs outline-none focus:border-brand-400"
                          />
                          <button className="rounded-lg border border-line px-3 py-1 text-xs font-medium text-ink hover:bg-paper">
                            Save
                          </button>
                        </form>
                      </details>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card>
        <CardBody className="space-y-4">
          <h2 className="text-base font-semibold text-ink">{m.admin.addStaff}</h2>
          <form action={createStaffAction} className="grid gap-4 sm:grid-cols-2">
            <input type="hidden" name="uiLocale" value={locale} />
            <Field label={m.common.name}>
              <Input name="name" required minLength={2} maxLength={80} />
            </Field>
            <Field label={m.common.email}>
              <Input name="email" type="email" required maxLength={120} />
            </Field>
            <Field label={m.common.phone}>
              <Input name="phone" inputMode="tel" maxLength={20} />
            </Field>
            <Field label={m.admin.role}>
              <Select name="role" defaultValue="COUNSELLOR">
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role.toLowerCase()}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Initial password" hint="Minimum 8 characters. Share it privately.">
              <Input name="password" type="password" required minLength={8} maxLength={100} autoComplete="new-password" />
            </Field>
            <div className="flex items-end">
              <SubmitButton pendingText={m.common.loading}>{m.admin.addStaff}</SubmitButton>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
