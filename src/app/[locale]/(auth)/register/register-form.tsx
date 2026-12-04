"use client";

import { useActionState } from "react";
import { registerAction } from "../actions";
import { Field, Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert } from "@/components/ui/card";
import type { ActionState } from "@/lib/action-state";

export function RegisterForm({
  locale,
  labels,
}: {
  locale: string;
  labels: {
    name: string;
    email: string;
    phone: string;
    city: string;
    password: string;
    confirmPassword: string;
    createAccount: string;
  };
}) {
  const [state, action] = useActionState<ActionState, FormData>(registerAction, null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      {state?.error ? <Alert tone="danger">{state.error}</Alert> : null}
      <Field label={labels.name}>
        <Input name="name" required autoComplete="name" autoFocus minLength={2} maxLength={80} />
      </Field>
      <Field label={labels.email}>
        <Input name="email" type="email" required autoComplete="email" />
      </Field>
      <Field label={labels.phone}>
        <Input name="phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" />
      </Field>
      <Field label={labels.city}>
        <Input name="city" autoComplete="address-level2" maxLength={60} />
      </Field>
      <Field label={labels.password}>
        <Input name="password" type="password" required autoComplete="new-password" minLength={8} maxLength={100} />
      </Field>
      <Field label={labels.confirmPassword}>
        <Input name="confirm" type="password" required autoComplete="new-password" minLength={8} maxLength={100} />
      </Field>
      <SubmitButton className="w-full">{labels.createAccount}</SubmitButton>
    </form>
  );
}
