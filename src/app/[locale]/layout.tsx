import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, Noto_Sans_Kannada } from "next/font/google";
import { locales, isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";
import { env } from "@/lib/env";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], variable: "--font-kannada", display: "swap", weight: ["400", "500", "600", "700"] });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return {
    metadataBase: new URL(env.appUrl),
    title: { default: m.meta.title, template: `%s · ${m.brand.name}` },
    description: m.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", kn: "/kn" },
    },
    openGraph: {
      title: m.meta.title,
      description: m.meta.description,
      url: `/${locale}`,
      siteName: m.brand.name,
      locale: locale === "kn" ? "kn_IN" : "en_IN",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={`${inter.variable} ${kannada.variable}`}>
      <body>{children}</body>
    </html>
  );
}
