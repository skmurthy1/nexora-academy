import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getAppSettings } from "@/lib/settings";
import { getMessages } from "@/messages";
import { MessageCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function MarketingLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const settings = await getAppSettings();
  const m = getMessages(locale);
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale} />
      <a
        href={settings.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#1faa59] px-4 py-3 text-sm font-semibold text-[#fff] shadow-lg shadow-black/20 transition hover:bg-[#178a48]"
        aria-label={m.common.whatsapp}
      >
        <MessageCircle className="size-4" />
        <span className="hidden sm:inline">{m.common.whatsapp}</span>
      </a>
    </>
  );
}
