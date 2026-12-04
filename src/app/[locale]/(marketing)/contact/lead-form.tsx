"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitLead } from "./actions";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert } from "@/components/ui/card";
import type { ActionState } from "@/lib/action-state";

export function LeadForm({
  labels,
}: {
  labels: {
    name: string;
    email: string;
    phone: string;
    city: string;
    track: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    successTitle: string;
    successBody: string;
    trackBuilder: string;
    trackMarketer: string;
    optional: string;
  };
}) {
  const [state, action] = useActionState<ActionState, FormData>(submitLead, null);

  if (state?.message === "ok") {
    return (
      <div className="rounded-2xl border border-success-500/30 bg-success-50 p-8 text-center">
        <CheckCircle2 className="mx-auto size-9 text-success-600" />
        <h3 className="mt-3 text-lg font-semibold text-ink">{labels.successTitle}</h3>
        <p className="mt-2 text-sm leading-6 text-ink-soft">{labels.successBody}</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state?.error ? <Alert tone="danger">{state.error}</Alert> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={labels.name} error={state?.fieldErrors?.name}>
          <Input name="name" required autoComplete="name" maxLength={80} />
        </Field>
        <Field label={labels.email} error={state?.fieldErrors?.email}>
          <Input name="email" type="email" required autoComplete="email" maxLength={160} />
        </Field>
        <Field label={labels.phone} error={state?.fieldErrors?.phone}>
          <Input name="phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" />
        </Field>
        <Field label={`${labels.city} (${labels.optional})`}>
          <Input name="city" autoComplete="address-level2" maxLength={60} />
        </Field>
      </div>
      <Field label={labels.track}>
        <Select name="track" defaultValue="BUILDER">
          <option value="BUILDER">{labels.trackBuilder}</option>
          <option value="MARKETER">{labels.trackMarketer}</option>
        </Select>
      </Field>
      <Field label={labels.message} error={state?.fieldErrors?.message}>
        <Textarea name="message" rows={4} maxLength={1000} placeholder={labels.messagePlaceholder} />
      </Field>
      <SubmitButton className="w-full sm:w-auto">{labels.submit}</SubmitButton>
    </form>
  );
}
