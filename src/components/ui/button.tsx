import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60";

const variantClass = {
  primary: "bg-brand-600 text-[#fff] shadow-sm shadow-brand-600/20 hover:bg-brand-700",
  secondary: "bg-ink text-[#fff] hover:bg-ink/90",
  outline: "border border-line bg-white text-ink hover:border-brand-300 hover:bg-brand-50",
  ghost: "text-ink hover:bg-paper",
  accent: "bg-accent-400 text-ink hover:bg-accent-500",
  danger: "bg-danger-600 text-[#fff] hover:bg-danger-600/90",
  success: "bg-success-600 text-[#fff] hover:bg-success-600/90",
} as const;

const sizeClass = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
} as const;

type Variant = keyof typeof variantClass;
type Size = keyof typeof sizeClass;

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variantClass[variant], sizeClass[size], className);
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

type LinkButtonProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant = "primary", size = "md", className, ...props }: LinkButtonProps) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}
