import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { Card, CardBody } from "@/components/ui/card";
import { ProfileForm, PasswordForm } from "./account-forms";

export default async function AccountPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await requireStaff(locale);
  const m = getMessages(locale);
  const me = await db.user.findUniqueOrThrow({
    where: { id: user.id },
    select: { name: true, email: true, phone: true },
  });

  const labels = {
    name: m.auth.name,
    email: m.admin.emailLabel,
    phone: m.admin.phoneLabel,
    currentPassword: m.admin.currentPasswordLabel,
    currentPasswordHint: m.admin.currentPasswordHint,
    saveProfile: m.admin.saveProfile,
    newPassword: m.admin.newPasswordLabel,
    confirmPassword: m.admin.confirmPasswordLabel,
    savePassword: m.admin.savePassword,
  };
  const messages: Record<string, string> = {
    profileUpdated: m.admin.profileUpdated,
    passwordChanged: m.admin.passwordChanged,
  };

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-lg font-semibold tracking-tight text-ink">{m.admin.account}</h1>

      <Card>
        <CardBody>
          <h2 className="text-sm font-semibold text-ink">{m.admin.profileTitle}</h2>
          <p className="mt-1 text-xs leading-5 text-ink-soft">{m.admin.profileHint}</p>
          <ProfileForm
            locale={locale}
            defaults={{ name: me.name, email: me.email, phone: me.phone ?? "" }}
            labels={labels}
            messages={messages}
          />
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <h2 className="text-sm font-semibold text-ink">{m.admin.passwordTitle}</h2>
          <p className="mt-1 text-xs leading-5 text-ink-soft">{m.admin.passwordHint}</p>
          <PasswordForm locale={locale} labels={labels} messages={messages} />
        </CardBody>
      </Card>
    </div>
  );
}
