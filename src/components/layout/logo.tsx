import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid size-9 place-items-center rounded-xl bg-ink text-white shadow-sm",
        className,
      )}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none">
        <path d="M5 19V5l14 14V5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-accent-400 ring-2 ring-white" />
    </span>
  );
}

export function Logo({
  locale,
  brand = "Nexora Academy",
  parent = "Nexora Softwares",
}: {
  locale: string;
  brand?: string;
  parent?: string;
}) {
  return (
    <Link href={`/${locale}`} className="group flex items-center gap-2.5" aria-label={brand}>
      <LogoMark />
      <span className="leading-tight">
        <span className="block text-[15px] font-semibold tracking-tight text-ink">{brand}</span>
        <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft">
          {parent}
        </span>
      </span>
    </Link>
  );
}
