"use client";

import { useActionState } from "react";
import { createApplication } from "./actions";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert } from "@/components/ui/card";
import type { ActionState } from "@/lib/action-state";

type BatchOption = { id: string; name: string; seatsLeft: number; mode: string };

export function ApplyForm({
  locale,
  batches,
  defaultBatch,
  priceLabel,
  labels,
}: {
  locale: string;
  batches: BatchOption[];
  defaultBatch?: string;
  priceLabel: string;
  labels: {
    step1: string;
    step2: string;
    fullName: string;
    email: string;
    phone: string;
    city: string;
    track: string;
    trackHelp: string;
    builder: string;
    marketer: string;
    mode: string;
    modeHelp: string;
    offline: string;
    online: string;
    hybrid: string;
    batch: string;
    batchHelp: string;
    noBatch: string;
    refCode: string;
    notes: string;
    agree: string;
    submit: string;
    optional: string;
  };
}) {
  const [state, action] = useActionState<ActionState, FormData>(createApplication, null);

  return (
    <form action={action} className="space-y-8">
      <input type="hidden" name="locale" value={locale} />
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state?.error ? <Alert tone="danger">{state.error}</Alert> : null}

      <fieldset className="space-y-4">
        <legend className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{labels.step1}</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={labels.fullName} error={state?.fieldErrors?.fullName}>
            <Input name="fullName" required autoComplete="name" maxLength={80} />
          </Field>
          <Field label={labels.email} error={state?.fieldErrors?.email}>
            <Input name="email" type="email" required autoComplete="email" maxLength={160} />
          </Field>
          <Field label={labels.phone} error={state?.fieldErrors?.phone}>
            <Input name="phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" />
          </Field>
          <Field label={labels.city} error={state?.fieldErrors?.city}>
            <Input name="city" required autoComplete="address-level2" maxLength={60} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{labels.step2}</legend>
        <Field label={labels.track} hint={labels.trackHelp} error={state?.fieldErrors?.track}>
          <Select name="track" defaultValue="BUILDER">
            <option value="BUILDER">{labels.builder}</option>
            <option value="MARKETER">{labels.marketer}</option>
          </Select>
        </Field>
        <Field label={labels.mode} hint={labels.modeHelp} error={state?.fieldErrors?.mode}>
          <Select name="mode" defaultValue="OFFLINE">
            <option value="OFFLINE">{labels.offline}</option>
            <option value="ONLINE">{labels.online}</option>
            <option value="HYBRID">{labels.hybrid}</option>
          </Select>
        </Field>
        <Field label={labels.batch} hint={labels.batchHelp} error={state?.fieldErrors?.batchId}>
          <Select name="batchId" defaultValue={defaultBatch ?? ""}>
            <option value="">{labels.noBatch}</option>
            {batches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} · {b.seatsLeft} seats left
              </option>
            ))}
          </Select>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={labels.refCode}>
            <Input name="refCode" maxLength={40} />
          </Field>
          <Field label={labels.notes}>
            <Textarea name="notes" rows={3} maxLength={800} />
          </Field>
        </div>
      </fieldset>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-paper p-4 text-sm leading-6 text-ink-soft">
        <input type="checkbox" name="agree" className="mt-1 size-4 accent-brand-600" required />
        <span>{labels.agree}</span>
      </label>
      {state?.fieldErrors?.agree ? <p className="text-xs text-danger-600">{state.fieldErrors.agree}</p> : null}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-lg font-semibold text-ink">{priceLabel}</p>
        <SubmitButton size="lg">{labels.submit}</SubmitButton>
      </div>
    </form>
  );
}
