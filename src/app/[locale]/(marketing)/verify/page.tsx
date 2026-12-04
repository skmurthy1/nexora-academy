import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/marketing/page-header";
import { VerifyForm } from "./verify-form";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return pageMeta({ locale, path: "/verify", title: m.verifyPage.title, description: m.verifyPage.note });
}

export default async function VerifyLandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);

  return (
    <>
      <PageHeader title={m.verifyPage.title} subtitle={m.verifyPage.note} />
      <section className="py-12 sm:py-16">
        <div className="container-x max-w-xl">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <VerifyForm
              labels={{
                code: m.verifyPage.enterCode,
                placeholder: m.verifyPage.codePlaceholder,
                submit: m.verifyPage.check,
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
