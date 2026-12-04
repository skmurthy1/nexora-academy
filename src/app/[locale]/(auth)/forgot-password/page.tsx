import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { ForgotForm } from "./forgot-form";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: getMessages(locale).auth.forgotTitle,
    alternates: { canonical: `/${locale}/forgot-password` },
    robots: { index: false },
  };
}

export default async function ForgotPasswordPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);

  return (
    <div className="w-full max-w-sm rounded-2xl border border-line bg-white p-7 shadow-sm">
      <h1 className="text-xl font-semibold tracking-tight text-ink">{m.auth.forgotTitle}</h1>
      <p className="mt-1 text-sm text-ink-soft">{m.auth.forgotSubtitle}</p>
      <div className="mt-6">
        <ForgotForm locale={locale} labels={{ email: m.auth.email, send: m.auth.sendReset }} />
      </div>
      <Link href={`/${locale}/login`} className="mt-5 inline-block text-xs font-medium text-brand-700 hover:underline">
        {m.auth.backToLogin}
      </Link>
    </div>
  );
}
