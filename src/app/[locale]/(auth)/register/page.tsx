import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/auth/session";
import { RegisterForm } from "./register-form";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: getMessages(locale).auth.registerTitle,
    alternates: { canonical: `/${locale}/register` },
    robots: { index: false },
  };
}

export default async function RegisterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);

  const user = await getCurrentUser();
  if (user) redirect(`/${locale}/${user.role === "STUDENT" ? "portal" : "admin"}`);

  return (
    <div className="w-full max-w-sm rounded-2xl border border-line bg-white p-7 shadow-sm">
      <h1 className="text-xl font-semibold tracking-tight text-ink">{m.auth.registerTitle}</h1>
      <p className="mt-1 text-sm text-ink-soft">{m.auth.registerSubtitle}</p>
      <div className="mt-6">
        <RegisterForm
          locale={locale}
          labels={{
            name: m.auth.name,
            email: m.auth.email,
            phone: m.auth.phone,
            city: m.auth.city,
            password: m.auth.password,
            confirmPassword: m.auth.confirmPassword,
            createAccount: m.auth.createAccount,
          }}
        />
      </div>
      <div className="mt-5 flex items-center justify-between text-xs">
        <span className="text-ink-soft">{m.auth.haveAccount}</span>
        <Link href={`/${locale}/login`} className="font-medium text-brand-700 hover:underline">
          {m.auth.login}
        </Link>
      </div>
      <p className="mt-6 border-t border-line pt-4 text-xs leading-5 text-ink-soft">{m.auth.registerNote}</p>
    </div>
  );
}
