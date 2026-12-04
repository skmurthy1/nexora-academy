import Link from "next/link";
import { Logo } from "@/components/layout/logo";

export default async function AuthLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <div className="min-h-screen bg-paper">
      <div className="container-x flex min-h-screen flex-col">
        <header className="flex items-center justify-between py-6">
          <Logo locale={locale} />
          <Link href={`/${locale}`} className="text-xs font-medium text-ink-soft hover:text-ink">
            ← {locale === "kn" ? "ಮುಖಪುಟ" : "Home"}
          </Link>
        </header>
        <main id="main" className="flex flex-1 items-center justify-center py-10">
          {children}
        </main>
        <footer className="py-6 text-center text-xs text-ink-soft">Nexora Academy · Bengaluru</footer>
      </div>
    </div>
  );
}
