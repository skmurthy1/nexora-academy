import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/auth/session";
import { LoginForm } from "./login-form";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: "Log in", alternates: { canonical: `/${locale}/login` }, robots: { index: false } };
}

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string; reset?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { next, reset } = await searchParams;
  const m = getMessages(locale);

  const user = await getCurrentUser();
  if (user) {
    redirect(next && next.startsWith("/") && !next.startsWith("//") ? next : `/${locale}/${user.role === "STUDENT" ? "portal" : "admin"}`);
  }

  return (
    <div className="w-full max-w-sm rounded-2xl border border-line bg-white p-7 shadow-sm">
      <h1 className="text-xl font-semibold tracking-tight text-ink">{m.auth.loginTitle}</h1>
      <p className="mt-1 text-sm text-ink-soft">{m.auth.loginSubtitle}</p>
      <div className="mt-6">
        <LoginForm
          locale={locale}
          next={next}
          labels={{ email: m.auth.email, password: m.auth.password, login: m.auth.login }}
          notice={reset ? m.auth.resetDone : undefined}
        />
      </div>
      <div className="mt-5 flex items-center justify-between text-xs">
        <Link href={`/${locale}/forgot-password`} className="font-medium text-brand-700 hover:underline">
          {m.auth.forgot}
        </Link>
        <Link href={`/${locale}/register`} className="font-medium text-brand-700 hover:underline">
          {m.auth.createAccount}
        </Link>
      </div>
      <p className="mt-6 border-t border-line pt-4 text-xs leading-5 text-ink-soft">{m.auth.noAccount}</p>
    </div>
  );
}
