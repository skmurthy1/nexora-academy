import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, XCircle, RefreshCw } from "lucide-react";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { db } from "@/lib/db";
import { getAppSettings } from "@/lib/settings";
import { buildUpiUri, upiQrDataUrl } from "@/lib/payments/upi";
import { formatDate, inr } from "@/lib/utils";
import { Badge } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { CopyField } from "./copy-field";
import { ProofForm } from "./proof-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Complete your payment", robots: { index: false } };

export default async function PayPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; reference: string }>;
  searchParams: Promise<{ submitted?: string }>;
}) {
  const { locale, reference } = await params;
  if (!isLocale(locale)) notFound();
  const { submitted } = await searchParams;
  const m = getMessages(locale);
  const settings = await getAppSettings();

  const payment = await db.payment.findUnique({
    where: { reference: reference.toUpperCase() },
    include: { application: { include: { batch: true } } },
  });

  if (!payment) {
    return (
      <div className="container-x max-w-xl py-20 text-center">
        <h1 className="text-2xl font-semibold text-ink">{m.payPage.notFoundTitle}</h1>
        <p className="mt-3 text-sm text-ink-soft">{m.payPage.notFoundBody}</p>
        <ButtonLink href={`/${locale}/contact`} className="mt-6">
          {m.nav.contact}
        </ButtonLink>
      </div>
    );
  }

  const amount = inr(payment.amountPaise);
  const upiUri = buildUpiUri({
    upiId: settings.upiId,
    payeeName: settings.payeeName,
    amountPaise: payment.amountPaise,
    reference: payment.reference,
  });
  const qr = await upiQrDataUrl(upiUri);
  const status = payment.status;

  return (
    <div className="container-x grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_0.9fr]">
      <div>
        <p className="eyebrow">{m.payPage.eyebrow}</p>
        <h1 className="h1 mt-2">{status === "VERIFIED" ? m.payPage.submittedTitle : m.payPage.title}</h1>
        <p className="mt-3 max-w-xl text-sm leading-7 text-ink-soft">
          {status === "VERIFIED" ? m.payPage.submittedBody : m.payPage.subtitle}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <CopyField value={payment.reference} label={m.payPage.referenceLabel} copiedLabel={m.common.copied} />
          <CopyField value={settings.upiId} label={m.payPage.upiLabel} copiedLabel={m.common.copied} />
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-line bg-paper p-5 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-soft">{m.payPage.student}</dt>
            <dd className="mt-1 font-medium text-ink">{payment.application.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-soft">{m.payPage.amountLabel}</dt>
            <dd className="mt-1 font-semibold text-ink">{amount}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-soft">{m.payPage.batch}</dt>
            <dd className="mt-1 text-ink">{payment.application.batch?.name ?? m.applyPage.noBatch}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-soft">{m.common.status}</dt>
            <dd className="mt-1">
              <Badge tone={status === "VERIFIED" ? "success" : status === "REJECTED" ? "danger" : status === "PROOF_SUBMITTED" ? "warn" : "neutral"}>
                {status === "VERIFIED"
                  ? m.common.verified
                  : status === "REJECTED"
                    ? m.common.rejected
                    : status === "PROOF_SUBMITTED"
                      ? m.common.pending
                      : m.common.pending}
              </Badge>
            </dd>
          </div>
        </dl>

        {status === "VERIFIED" ? (
          <div className="mt-8 rounded-2xl border border-success-500/30 bg-success-50 p-6">
            <CheckCircle2 className="size-7 text-success-600" />
            <h2 className="mt-2 text-base font-semibold text-ink">{m.payPage.submittedTitle}</h2>
            <p className="mt-1 text-sm leading-6 text-ink-soft">{m.payPage.nextSteps.join(" ")}</p>
            <ButtonLink href={`/${locale}/login`} className="mt-4">
              {m.auth.login}
            </ButtonLink>
          </div>
        ) : status === "REFUNDED" ? (
          <div className="mt-8 rounded-2xl border border-line bg-white p-6">
            <p className="text-sm font-semibold text-ink">{m.common.refunded}</p>
            <p className="mt-1 text-sm text-ink-soft">{m.payPage.questions}</p>
          </div>
        ) : status === "PROOF_SUBMITTED" && !submitted ? (
          <div className="mt-8 rounded-2xl border border-warn-500/30 bg-warn-50 p-6">
            <Clock className="size-7 text-warn-600" />
            <h2 className="mt-2 text-base font-semibold text-ink">{m.payPage.submittedTitle}</h2>
            <p className="mt-1 text-sm leading-6 text-ink-soft">{m.payPage.submittedBody}</p>
            <ul className="mt-3 space-y-1 text-sm text-ink-soft">
              {m.payPage.nextSteps.map((s) => (
                <li key={s}>· {s}</li>
              ))}
            </ul>
          </div>
        ) : status === "REJECTED" ? (
          <div className="mt-8 rounded-2xl border border-danger-500/30 bg-danger-50 p-6">
            <XCircle className="size-7 text-danger-600" />
            <h2 className="mt-2 text-base font-semibold text-ink">{m.payPage.rejectedTitle}</h2>
            {payment.rejectionReason ? <p className="mt-1 text-sm text-ink-soft">{payment.rejectionReason}</p> : null}
          </div>
        ) : null}

        {(status === "PENDING_PAYMENT" || status === "REJECTED") && (
          <div className="mt-8 rounded-2xl border border-line bg-white p-6">
            <ProofForm
              locale={locale}
              reference={payment.reference}
              defaultUtr={payment.utrNumber ?? undefined}
              labels={{
                title: m.payPage.proofTitle,
                utr: m.payPage.utrLabel,
                utrHint: m.payPage.utrHint,
                file: m.payPage.fileLabel,
                fileHint: m.payPage.fileHint,
                submit: m.payPage.submit,
              }}
            />
          </div>
        )}

        <p className="mt-6 text-xs text-ink-soft">
          {m.payPage.gstNote} · {m.payPage.questions}
        </p>
      </div>

      <aside className="space-y-4">
        {status !== "VERIFIED" && status !== "REFUNDED" ? (
          <div className="rounded-2xl border border-line bg-white p-6 text-center shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{m.payPage.upiLabel}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qr} alt={`UPI QR code for ${payment.reference}`} width={260} height={260} className="mx-auto mt-4 rounded-xl border border-line" />
            <p className="mt-4 text-2xl font-semibold tracking-tight text-ink">{amount}</p>
            <p className="text-xs text-ink-soft">{m.payPage.payeeLabel}: {settings.payeeName}</p>
            <p className="mt-1 font-mono text-xs text-ink-soft">{settings.upiId}</p>
            <a
              href={upiUri}
              className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-[#fff] transition hover:bg-brand-900"
            >
              {m.payPage.openUpi}
            </a>
            <p className="mt-3 text-xs leading-5 text-ink-soft">{m.payPage.qrHint}</p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{m.payPage.bankQrLabel}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/upi-barcode.jpg"
                alt={`Kotak Mahindra Bank UPI barcode for ${payment.reference}`}
                width={320}
                height={607}
                className="mx-auto mt-3 w-full max-w-[320px] rounded-xl border border-line"
              />
            </div>
          </div>
        ) : null}

        {status !== "VERIFIED" && status !== "REFUNDED" ? (
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-ink">{m.payPage.bankTitle}</h2>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-ink-soft">{m.payPage.bankAccountNameLabel}</dt>
              <dd className="text-right font-medium text-ink">{settings.bankAccountName}</dd>
              <dt className="text-ink-soft">{m.payPage.bankNameLabel}</dt>
              <dd className="text-right text-ink">{settings.bankName}</dd>
              <dt className="text-ink-soft">{m.payPage.bankBranchLabel}</dt>
              <dd className="text-right text-ink">{settings.bankBranch}</dd>
            </dl>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <CopyField value={settings.bankAccountNumber} label={m.payPage.bankAccountLabel} copiedLabel={m.common.copied} />
              <CopyField value={settings.bankIfsc} label={m.payPage.bankIfscLabel} copiedLabel={m.common.copied} />
            </div>
            <p className="mt-3 text-xs leading-5 text-ink-soft">{m.payPage.bankNote}</p>
          </div>
        ) : null}

        <div className="rounded-2xl border border-line bg-paper p-6">
          <h2 className="text-sm font-semibold text-ink">{m.payPage.stepsTitle}</h2>
          <ol className="mt-3 space-y-2 text-sm leading-6 text-ink-soft">
            {m.payPage.steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="font-semibold text-brand-600">{i + 1}.</span>
                {s}
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <RefreshCw className="size-4 text-brand-600" />
            {m.payPage.whatNext}
          </h2>
          <ul className="mt-2 space-y-1.5 text-xs leading-5 text-ink-soft">
            {m.payPage.nextSteps.map((s) => (
              <li key={s}>· {s}</li>
            ))}
          </ul>
          <p className="mt-3 border-t border-line pt-3 text-xs text-ink-soft">
            {m.common.language}: {locale === "kn" ? m.common.kannada : m.common.english} ·{" "}
            <Link href={`/${locale === "en" ? "kn" : "en"}/pay/${payment.reference}`} className="font-medium text-brand-700 hover:underline">
              {locale === "en" ? m.common.kannada : m.common.english}
            </Link>
          </p>
          <p className="mt-1 text-xs text-ink-soft">{formatDate(payment.createdAt, locale)}</p>
        </div>
      </aside>
    </div>
  );
}
