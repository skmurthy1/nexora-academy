import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireOwner } from "@/lib/auth/guards";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";
import { getAppSettings } from "@/lib/settings";
import { Alert, Card, CardBody } from "@/components/ui/card";
import { Field, Input, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { saveSettingsAction } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Settings — Admin", robots: { index: false } };

export default async function AdminSettingsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  await requireOwner(locale);
  const { saved, error } = await searchParams;
  const m = getMessages(locale);
  const s = await getAppSettings();

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="h2">{m.admin.settingsTitle}</h1>

      {saved === "1" && <Alert tone="success">{m.admin.saved}</Alert>}
      {error ? <Alert tone="danger">{error}</Alert> : null}

      <Card>
        <CardBody>
          <form action={saveSettingsAction} className="grid gap-4 sm:grid-cols-2">
            <input type="hidden" name="uiLocale" value={locale} />
            <Field label={m.admin.upiId}>
              <Input name="upiId" defaultValue={s.upiId} required />
            </Field>
            <Field label={m.admin.payeeName}>
              <Input name="payeeName" defaultValue={s.payeeName} required />
            </Field>
            <Field label={m.admin.supportPhone}>
              <Input name="supportPhone" defaultValue={s.supportPhone} required />
            </Field>
            <Field label={m.admin.whatsappUrl}>
              <Input name="whatsappUrl" type="url" defaultValue={s.whatsappUrl} required />
            </Field>
            <Field label={m.admin.gstin}>
              <Input name="gstin" defaultValue={s.gstin} />
            </Field>
            <Field label={m.admin.gstRate}>
              <Input name="gstRate" type="number" min={0} max={28} step="0.5" defaultValue={s.gstRate} required />
            </Field>
            <Field label={m.admin.legalName} className="sm:col-span-2">
              <Input name="legalName" defaultValue={s.legalName} required />
            </Field>
            <Field label={m.admin.address} className="sm:col-span-2">
              <Textarea name="address" defaultValue={s.address} required />
            </Field>
            <Field label={m.admin.price} hint="One-time program fee in rupees.">
              <Input name="price" type="number" min={0} step="1" defaultValue={s.pricePaise / 100} required />
            </Field>
            <div className="hidden sm:block" />

            <div className="sm:col-span-2 mt-2 border-t border-line pt-4">
              <h2 className="text-sm font-semibold text-ink">{m.payPage.bankTitle}</h2>
            </div>
            <Field label={m.payPage.bankAccountNameLabel}>
              <Input name="bankAccountName" defaultValue={s.bankAccountName} required />
            </Field>
            <Field label={m.payPage.bankNameLabel}>
              <Input name="bankName" defaultValue={s.bankName} required />
            </Field>
            <Field label={m.payPage.bankBranchLabel}>
              <Input name="bankBranch" defaultValue={s.bankBranch} />
            </Field>
            <Field label={m.payPage.bankAccountLabel}>
              <Input name="bankAccountNumber" defaultValue={s.bankAccountNumber} required />
            </Field>
            <Field label={m.payPage.bankIfscLabel}>
              <Input name="bankIfsc" defaultValue={s.bankIfsc} required />
            </Field>

            <div className="sm:col-span-2">
              <SubmitButton pendingText={m.common.loading}>{m.admin.saveSettings}</SubmitButton>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
