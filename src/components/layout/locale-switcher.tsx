"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

function SwitcherLink({ href, other, label }: { href: string; other: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-brand-300 hover:bg-brand-50"
      aria-label={label}
    >
      {other === "kn" ? "ಕನ್ನಡ" : "English"}
    </Link>
  );
}

function localeHrefFromPath(pathname: string, locale: string) {
  const segments = pathname.split("/");
  const other = locale === "en" ? "kn" : "en";
  segments[1] = other;
  return { href: segments.join("/"), other };
}

function LocaleSwitcherWithQuery({ locale, label }: { locale: string; label: string }) {
  const pathname = usePathname();
  const search = useSearchParams();
  const { href, other } = localeHrefFromPath(pathname, locale);
  const query = search.toString();
  return <SwitcherLink href={query ? `${href}?${query}` : href} other={other} label={label} />;
}

function LocaleSwitcherFallback({ locale, label }: { locale: string; label: string }) {
  const pathname = usePathname();
  const { href, other } = localeHrefFromPath(pathname, locale);
  return <SwitcherLink href={href} other={other} label={label} />;
}

export function LocaleSwitcher({ locale, label }: { locale: string; label: string }) {
  return (
    <Suspense fallback={<LocaleSwitcherFallback locale={locale} label={label} />}>
      <LocaleSwitcherWithQuery locale={locale} label={label} />
    </Suspense>
  );
}
