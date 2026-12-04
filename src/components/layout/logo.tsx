import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn("relative size-9 shrink-0 overflow-hidden rounded-xl shadow-sm", className)}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width={36} height={36} className="size-full object-cover" />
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
