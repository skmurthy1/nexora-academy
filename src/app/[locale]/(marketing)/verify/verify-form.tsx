"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";

export function VerifyForm({
  labels,
}: {
  labels: { code: string; placeholder: string; submit: string };
}) {
  const [code, setCode] = useState("");
  const router = useRouter();

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const trimmed = code.trim();
        if (trimmed) router.push(`/verify/${encodeURIComponent(trimmed)}`);
      }}
    >
      <Field label={labels.code}>
        <Input
          name="code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder={labels.placeholder}
          autoComplete="off"
          maxLength={80}
          required
        />
      </Field>
      <Button type="submit" className="w-full sm:w-auto">
        {labels.submit}
      </Button>
    </form>
  );
}
