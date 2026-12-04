import Link from "next/link";
import { getMessages } from "@/messages";
import { getAppSettings } from "@/lib/settings";
import { LogoMark } from "./logo";

export async function SiteFooter({ locale }: { locale: string }) {
  const m = getMessages(locale);
  const settings = await getAppSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink text-[#fff]">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="bg-white/10" />
            <div>
              <p className="text-sm font-semibold">{m.brand.name}</p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/50">{m.brand.parent}</p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
            {m.brand.tagline} · {m.brand.city}
          </p>
          <p className="mt-3 text-xs leading-6 text-white/45">{settings.address}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">{m.nav.curriculum}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><Link className="hover:text-[#fff]" href={`/${locale}/curriculum`}>{m.nav.curriculum}</Link></li>
            <li><Link className="hover:text-[#fff]" href={`/${locale}/batches`}>{m.nav.batches}</Link></li>
            <li><Link className="hover:text-[#fff]" href={`/${locale}/pricing`}>{m.nav.pricing}</Link></li>
            <li><Link className="hover:text-[#fff]" href={`/${locale}/blog`}>{m.nav.blog}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">{m.nav.contact}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><Link className="hover:text-[#fff]" href={`/${locale}/contact`}>{m.nav.contact}</Link></li>
            <li><a className="hover:text-[#fff]" href={settings.whatsappUrl} target="_blank" rel="noopener noreferrer">{m.common.whatsapp}</a></li>
            <li><a className="hover:text-[#fff]" href={`tel:${settings.supportPhone.replace(/\s/g, "")}`}>{settings.supportPhone}</a></li>
            <li><Link className="hover:text-[#fff]" href={`/${locale}/login`}>{m.nav.login}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">{m.legal.privacy.title}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><Link className="hover:text-[#fff]" href={`/${locale}/legal/privacy`}>{m.legal.privacy.title}</Link></li>
            <li><Link className="hover:text-[#fff]" href={`/${locale}/legal/terms`}>{m.legal.terms.title}</Link></li>
            <li><Link className="hover:text-[#fff]" href={`/${locale}/legal/refund`}>{m.legal.refund.title}</Link></li>
            <li><Link className="hover:text-[#fff]" href={`/${locale}/verify`}>{m.verifyPage.title}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {settings.legalName}. {m.brand.city}.</p>
          <p>{m.common.poweredBy} {m.brand.parent} · GST invoice provided</p>
        </div>
      </div>
    </footer>
  );
}
