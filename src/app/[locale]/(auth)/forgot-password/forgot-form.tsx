"use client";

import { useActionState } from "react";
import { requestPasswordReset } from "../actions";
import { Field, Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert } from "@/components/ui/card";
import type { ActionState } from "@/lib/action-state";

export function ForgotForm({
  locale,
  labels,
}: {
  locale: string;
  labels: { email: string; send: string };
}) {
  const [state, action] = useActionState<ActionState, FormData>(requestPasswordReset, null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      {state?.message ? <Alert tone="success">{state.message}</Alert> : null}
      {state?.error ? <Alert tone="danger">{state.error}</Alert> : null}
      <Field label={labels.email}>
        <Input name="email" type="email" required autoComplete="email" autoFocus />
      </Field>
      <SubmitButton className="w-full">{labels.send}</SubmitButton>
    </form>
  );
}
