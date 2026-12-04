"use client";

import { useActionState } from "react";
import { updateProfileAction, changePasswordAction } from "./actions";
import { Field, Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Alert } from "@/components/ui/card";
import type { ActionState } from "@/lib/action-state";

type Labels = {
  name: string;
  email: string;
  phone: string;
  currentPassword: string;
  currentPasswordHint: string;
  saveProfile: string;
  newPassword: string;
  confirmPassword: string;
  savePassword: string;
};

function Feedback({ state, messages }: { state: ActionState; messages: Record<string, string> }) {
  if (state?.error) return <Alert tone="danger">{state.error}</Alert>;
  if (state?.message) return <Alert tone="success">{messages[state.message] ?? state.message}</Alert>;
  return null;
}

export function ProfileForm({
  locale,
  defaults,
  labels,
  messages,
}: {
  locale: string;
  defaults: { name: string; email: string; phone: string };
  labels: Labels;
  messages: Record<string, string>;
}) {
  const [state, action] = useActionState<ActionState, FormData>(updateProfileAction, null);
  return (
    <form action={action} className="mt-4 space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <Feedback state={state} messages={messages} />
      <Field label={labels.name}>
        <Input name="name" defaultValue={defaults.name} required autoComplete="name" />
      </Field>
      <Field label={labels.email}>
        <Input name="email" type="email" defaultValue={defaults.email} required autoComplete="email" />
      </Field>
      <Field label={labels.phone}>
        <Input name="phone" type="tel" defaultValue={defaults.phone} autoComplete="tel" placeholder="+91 98765 43210" />
      </Field>
      <Field label={labels.currentPassword} hint={labels.currentPasswordHint}>
        <Input name="currentPassword" type="password" autoComplete="current-password" />
      </Field>
      <SubmitButton>{labels.saveProfile}</SubmitButton>
    </form>
  );
}

export function PasswordForm({
  locale,
  labels,
  messages,
}: {
  locale: string;
  labels: Labels;
  messages: Record<string, string>;
}) {
  const [state, action] = useActionState<ActionState, FormData>(changePasswordAction, null);
  return (
    <form action={action} className="mt-4 space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <Feedback state={state} messages={messages} />
      <Field label={labels.currentPassword}>
        <Input name="currentPassword" type="password" required autoComplete="current-password" />
      </Field>
      <Field label={labels.newPassword}>
        <Input name="newPassword" type="password" required minLength={8} autoComplete="new-password" />
      </Field>
      <Field label={labels.confirmPassword}>
        <Input name="confirmPassword" type="password" required minLength={8} autoComplete="new-password" />
      </Field>
      <SubmitButton>{labels.savePassword}</SubmitButton>
    </form>
  );
}
