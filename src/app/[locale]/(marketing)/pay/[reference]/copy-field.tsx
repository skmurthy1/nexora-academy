"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyField({ value, label, copiedLabel }: { value: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className={cn(
        "group flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 text-left transition hover:border-brand-200",
      )}
      aria-label={`${label}: ${value}`}
    >
      <span className="min-w-0">
        <span className="block text-[11px] uppercase tracking-wider text-ink-soft">{label}</span>
        <span className="block truncate font-mono text-sm font-medium text-ink">{value}</span>
      </span>
      <span className="shrink-0 text-ink-soft group-hover:text-brand-700">
        {copied ? <Check className="size-4 text-success-600" /> : <Copy className="size-4" />}
      </span>
      <span className="sr-only">{copied ? copiedLabel : label}</span>
    </button>
  );
}
