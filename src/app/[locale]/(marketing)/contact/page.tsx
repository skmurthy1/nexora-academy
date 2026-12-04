import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Clock, MessageCircle, Phone } from "lucide-react";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getAppSettings } from "@/lib/settings";
import { PageHeader } from "@/components/marketing/page-header";
import { LeadForm } from "./lead-form";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return pageMeta({ locale, path: "/contact", title: m.contactPage.title, description: m.contactPage.subtitle });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);
  const settings = await getAppSettings();

  const details = [
    { icon: MapPin, label: m.contactPage.addressLabel, value: settings.address },
    { icon: Clock, label: m.contactPage.hoursLabel, value: m.contactPage.hours },
    {
      icon: Phone,
      label: m.contactPage.callLabel,
      value: settings.supportPhone,
      href: `tel:${settings.supportPhone.replace(/\s/g, "")}`,
    },
    { icon: MessageCircle, label: m.contactPage.whatsappLabel, value: m.common.whatsapp, href: settings.whatsappUrl },
  ];

  return (
    <>
      <PageHeader eyebrow={m.contactPage.eyebrow} title={m.contactPage.title} subtitle={m.contactPage.subtitle} />
      <section className="py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-ink">{m.contactPage.formTitle}</h2>
            <div className="mt-6">
              <LeadForm
                labels={{
                  name: m.contactPage.name,
                  email: m.contactPage.email,
                  phone: m.contactPage.phone,
                  city: m.contactPage.city,
                  track: m.contactPage.track,
                  message: m.contactPage.message,
                  messagePlaceholder: m.contactPage.messagePlaceholder,
                  submit: m.contactPage.submit,
                  successTitle: m.contactPage.successTitle,
                  successBody: m.contactPage.successBody,
                  trackBuilder: m.common.builder,
                  trackMarketer: m.common.marketer,
                  optional: m.common.optional,
                }}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-paper p-6">
              <h2 className="text-sm font-semibold text-ink">{m.contactPage.altTitle}</h2>
              <ul className="mt-5 space-y-5">
                {details.map((d) => (
                  <li key={d.label} className="flex gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-brand-700 shadow-sm">
                      <d.icon className="size-4" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-ink-soft">{d.label}</p>
                      {d.href ? (
                        <a href={d.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-ink hover:text-brand-700">
                          {d.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-ink">{d.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h3 className="text-sm font-semibold text-ink">{m.contactPage.visitTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{m.contactPage.visitBody}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
