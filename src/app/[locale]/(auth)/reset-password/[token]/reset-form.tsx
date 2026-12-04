"use client";

import { useActionState } from "react";
import { resetPasswordAction } from "../../actions";
import { Field, Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert } from "@/components/ui/card";
import type { ActionState } from "@/lib/action-state";

export function ResetForm({
  locale,
  token,
  labels,
}: {
  locale: string;
  token: string;
  labels: { password: string; confirm: string; submit: string };
}) {
  const [state, action] = useActionState<ActionState, FormData>(resetPasswordAction, null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="token" value={token} />
      {state?.error ? <Alert tone="danger">{state.error}</Alert> : null}
      <Field label={labels.password}>
        <Input name="password" type="password" required minLength={8} autoComplete="new-password" autoFocus />
      </Field>
      <Field label={labels.confirm}>
        <Input name="confirm" type="password" required minLength={8} autoComplete="new-password" />
      </Field>
      <SubmitButton className="w-full">{labels.submit}</SubmitButton>
    </form>
  );
}
