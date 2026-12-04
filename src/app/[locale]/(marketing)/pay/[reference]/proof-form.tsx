"use client";

import { useActionState } from "react";
import { submitProofAction } from "../actions";
import { Field, Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert } from "@/components/ui/card";
import type { ActionState } from "@/lib/action-state";

export function ProofForm({
  locale,
  reference,
  defaultUtr,
  labels,
}: {
  locale: string;
  reference: string;
  defaultUtr?: string;
  labels: { title: string; utr: string; utrHint: string; file: string; fileHint: string; submit: string };
}) {
  const [state, action] = useActionState<ActionState, FormData>(submitProofAction, null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="reference" value={reference} />
      <h3 className="text-sm font-semibold text-ink">{labels.title}</h3>
      {state?.error ? <Alert tone="danger">{state.error}</Alert> : null}
      <Field label={labels.utr} hint={labels.utrHint}>
        <Input name="utr" required defaultValue={defaultUtr} placeholder="e.g. 412345678901" autoComplete="off" />
      </Field>
      <Field label={labels.file} hint={labels.fileHint} error={state?.fieldErrors?.file}>
        <input
          type="file"
          name="file"
          required
          accept="image/jpeg,image/png,image/webp,application/pdf"
          className="block w-full cursor-pointer rounded-xl border border-line bg-white text-sm text-ink-soft file:mr-3 file:border-0 file:bg-paper file:px-3 file:py-2.5 file:text-sm file:font-medium file:text-ink"
        />
      </Field>
      <SubmitButton className="w-full">{labels.submit}</SubmitButton>
    </form>
  );
}
