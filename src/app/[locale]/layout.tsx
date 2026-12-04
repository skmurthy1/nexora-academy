import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Noto_Sans_Kannada } from "next/font/google";
import { locales, isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";
import { env } from "@/lib/env";
import { siteName } from "@/lib/seo";
import "../globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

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
    openGraph: {
      title: m.meta.title,
      description: m.meta.description,
      siteName: m.brand.name,
      locale: locale === "kn" ? "kn_IN" : "en_IN",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: m.brand.name }],
    },
    twitter: { card: "summary_large_image" },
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
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteName,
      url: env.appUrl,
      logo: `${env.appUrl.replace(/\/$/, "")}/logo.png`,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteName,
      url: `${env.appUrl.replace(/\/$/, "")}/${locale}`,
      inLanguage: ["en-IN", "kn-IN"],
    },
  ];
  return (
    <html lang={locale} className={`${inter.variable} ${kannada.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
