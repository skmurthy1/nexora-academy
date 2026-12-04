import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { ResetForm } from "./reset-form";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: getMessages(locale).auth.resetTitle,
    alternates: { canonical: `/${locale}/reset-password` },
    robots: { index: false },
  };
}

export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ locale: string; token: string }>;
}) {
  const { locale, token } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);

  return (
    <div className="w-full max-w-sm rounded-2xl border border-line bg-white p-7 shadow-sm">
      <h1 className="text-xl font-semibold tracking-tight text-ink">{m.auth.resetTitle}</h1>
      <div className="mt-6">
        <ResetForm
          locale={locale}
          token={token}
          labels={{ password: m.auth.newPassword, confirm: m.auth.confirmPassword, submit: m.auth.resetSubmit }}
        />
      </div>
    </div>
  );
}
