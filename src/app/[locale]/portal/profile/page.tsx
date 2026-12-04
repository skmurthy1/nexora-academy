import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { db } from "@/lib/db";
import { Card, CardBody } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { updateProfileAction, changePasswordAction } from "./actions";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getMessages(locale).portal.profileTitle, robots: { index: false } };
}

export default async function PortalProfilePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ saved?: string; pw?: string; error?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { saved, pw, error } = await searchParams;
  const user = await requireStudent(locale);
  const m = getMessages(locale);
  const row = await db.user.findUniqueOrThrow({ where: { id: user.id } });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="h2">{m.portal.profileTitle}</h1>
        <p className="mt-1 text-sm text-ink-soft">{m.portal.profileSubtitle}</p>
      </div>

      {saved === "1" && (
        <div role="status" className="rounded-xl border border-success-600/20 bg-success-50 px-4 py-3 text-sm font-medium text-success-600">
          {m.portal.profileSaved}
        </div>
      )}
      {error === "1" && (
        <div role="alert" className="rounded-xl border border-danger-600/20 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-600">
          {m.common.error}
        </div>
      )}
      {pw === "changed" && (
        <div role="status" className="rounded-xl border border-success-600/20 bg-success-50 px-4 py-3 text-sm font-medium text-success-600">
          {m.portal.passwordChanged}
        </div>
      )}
      {pw === "wrong" && (
        <div role="alert" className="rounded-xl border border-danger-600/20 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-600">
          {m.portal.wrongPassword}
        </div>
      )}
      {pw === "invalid" && (
        <div role="alert" className="rounded-xl border border-danger-600/20 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-600">
          {m.common.error}
        </div>
      )}

      <Card>
        <CardBody>
          <form action={updateProfileAction} className="grid gap-4 sm:grid-cols-2">
            <input type="hidden" name="uiLocale" value={locale} />
            <Field label={m.common.name}>
              <Input name="name" defaultValue={row.name} required minLength={2} maxLength={80} />
            </Field>
            <Field label={m.common.email}>
              <Input value={row.email} disabled />
            </Field>
            <Field label={m.common.phone}>
              <Input name="phone" defaultValue={row.phone ?? ""} inputMode="tel" maxLength={20} />
            </Field>
            <Field label={m.common.city}>
              <Input name="city" defaultValue={row.city ?? ""} maxLength={60} />
            </Field>
            <Field label={m.common.language}>
              <Select name="preferredLocale" defaultValue={row.locale}>
                <option value="en">{m.common.english}</option>
                <option value="kn">{m.common.kannada}</option>
              </Select>
            </Field>
            <div className="flex items-end">
              <SubmitButton pendingText={m.common.loading}>{m.portal.saveProfile}</SubmitButton>
            </div>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <h2 className="mb-4 text-base font-semibold text-ink">{m.portal.changePassword}</h2>
          <form action={changePasswordAction} className="grid gap-4 sm:grid-cols-3">
            <input type="hidden" name="uiLocale" value={locale} />
            <Field label={m.portal.currentPassword}>
              <Input name="current" type="password" autoComplete="current-password" required />
            </Field>
            <Field label={m.portal.newPassword}>
              <Input name="next" type="password" autoComplete="new-password" required minLength={8} />
            </Field>
            <Field label={m.portal.confirmNewPassword}>
              <Input name="confirm" type="password" autoComplete="new-password" required minLength={8} />
            </Field>
            <div className="sm:col-span-3">
              <SubmitButton pendingText={m.common.loading}>{m.portal.changePassword}</SubmitButton>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
