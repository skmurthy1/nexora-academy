import { getMessages } from "@/messages";
import { getAppSettings } from "@/lib/settings";
import { Logo } from "./logo";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav } from "./mobile-nav";
import Link from "next/link";

export async function SiteHeader({ locale }: { locale: string }) {
  const m = getMessages(locale);
  const settings = await getAppSettings();
  const items = [
    { href: `/${locale}/curriculum`, label: m.nav.curriculum },
    { href: `/${locale}/batches`, label: m.nav.batches },
    { href: `/${locale}/pricing`, label: m.nav.pricing },
    { href: `/${locale}/about`, label: m.nav.about },
    { href: `/${locale}/faq`, label: m.nav.faq },
    { href: `/${locale}/blog`, label: m.nav.blog },
    { href: `/${locale}/contact`, label: m.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo locale={locale} brand={m.brand.name} parent={m.brand.parent} />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-2 text-[13.5px] font-medium text-ink-soft transition hover:bg-paper hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <LocaleSwitcher locale={locale} label={m.common.language} />
            <Link
              href={`/${locale}/login`}
              className="rounded-xl px-3 py-2 text-[13.5px] font-semibold text-ink hover:bg-paper"
            >
              {m.nav.login}
            </Link>
          </div>
          <Link
            href={`/${locale}/apply`}
            className="hidden h-9 items-center rounded-xl bg-brand-600 px-4 text-[13.5px] font-semibold text-[#fff] shadow-sm shadow-brand-600/20 transition hover:bg-brand-700 sm:inline-flex"
          >
            {m.nav.apply}
          </Link>
          <a
            href={settings.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center rounded-xl border border-line px-3 text-[13px] font-semibold text-ink lg:inline-flex"
          >
            WhatsApp
          </a>
          <MobileNav
            items={items}
            loginHref={`/${locale}/login`}
            applyHref={`/${locale}/apply`}
            loginLabel={m.nav.login}
            applyLabel={m.nav.apply}
          />
        </div>
      </div>
    </header>
  );
}
