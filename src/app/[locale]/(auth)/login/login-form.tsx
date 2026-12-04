"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";
import { Field, Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert } from "@/components/ui/card";
import type { ActionState } from "@/lib/action-state";

export function LoginForm({
  locale,
  next,
  labels,
  notice,
}: {
  locale: string;
  next?: string;
  labels: { email: string; password: string; login: string };
  notice?: string;
}) {
  const [state, action] = useActionState<ActionState, FormData>(loginAction, null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      {next ? <input type="hidden" name="next" value={next} /> : null}
      {notice ? <Alert tone="success">{notice}</Alert> : null}
      {state?.error ? <Alert tone="danger">{state.error}</Alert> : null}
      <Field label={labels.email}>
        <Input name="email" type="email" required autoComplete="email" autoFocus />
      </Field>
      <Field label={labels.password}>
        <Input name="password" type="password" required autoComplete="current-password" />
      </Field>
      <SubmitButton className="w-full">{labels.login}</SubmitButton>
    </form>
  );
}
