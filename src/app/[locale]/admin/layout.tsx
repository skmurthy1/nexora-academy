import Link from "next/link";
import type { Role } from "@prisma/client";
import { requireStaff } from "@/lib/auth/guards";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { Logo } from "@/components/layout/logo";
import { AdminNav, type NavItem } from "@/components/admin/admin-nav";
import { logoutAction } from "@/app/[locale]/(auth)/actions";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await requireStaff(locale);
  const m = getMessages(locale);

  const allowed = (roles: Role[]) => roles.includes(user.role);
  const items: NavItem[] = [
    { href: `/${locale}/admin`, label: m.admin.dashboard },
    { href: `/${locale}/admin/payments`, label: m.admin.payments },
    ...(allowed(["OWNER", "COUNSELLOR"]) ? [{ href: `/${locale}/admin/leads`, label: m.admin.leads }] : []),
    ...(allowed(["OWNER", "TRAINER"]) ? [{ href: `/${locale}/admin/lessons`, label: m.admin.lessons }] : []),
    ...(allowed(["OWNER", "TRAINER"]) ? [{ href: `/${locale}/admin/batches`, label: m.admin.batches }] : []),
    ...(allowed(["OWNER", "TRAINER"]) ? [{ href: `/${locale}/admin/students`, label: m.admin.students }] : []),
    ...(allowed(["OWNER", "FINANCE"]) ? [{ href: `/${locale}/admin/finance`, label: m.admin.finance }] : []),
    ...(allowed(["OWNER"]) ? [{ href: `/${locale}/admin/staff`, label: m.admin.staff }] : []),
    ...(allowed(["OWNER"]) ? [{ href: `/${locale}/admin/settings`, label: m.admin.settings }] : []),
    ...(allowed(["OWNER"]) ? [{ href: `/${locale}/admin/audit`, label: m.admin.audit }] : []),
    { href: `/${locale}/admin/account`, label: m.admin.account },
  ];

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-line bg-white">
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-4">
            <Logo locale={locale} />
            <span className="hidden rounded-full bg-ink px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#fff] sm:inline">
              {m.admin.title}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="hidden text-ink-soft sm:inline">
              {user.name} · {user.role.toLowerCase()}
            </span>
            <form action={logoutAction}>
              <input type="hidden" name="locale" value={locale} />
              <button className="rounded-lg border border-line px-3 py-1.5 font-medium text-ink hover:bg-paper">
                {m.nav.signout}
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="container-x grid gap-6 py-6 lg:grid-cols-[200px_1fr]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <AdminNav items={items} />
          <Link href={`/${locale}`} className="mt-4 hidden text-xs text-ink-soft hover:text-ink lg:block">
            ← {m.nav.home}
          </Link>
        </aside>
        <main id="main" className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
