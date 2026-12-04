import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { getActiveEnrollment, getPortalLessons } from "@/lib/portal-data";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { formatDate } from "@/lib/utils";
import { Badge, Card, CardBody, EmptyState } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { issueCertificateAction } from "./actions";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getMessages(locale).portal.navCertificate, robots: { index: false } };
}

export default async function PortalCertificatePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { error } = await searchParams;
  const user = await requireStudent(locale);
  const m = getMessages(locale);
  const enrollment = await getActiveEnrollment(user.id);

  if (!enrollment) {
    return (
      <div className="space-y-4">
        <h1 className="h2">{m.portal.navCertificate}</h1>
        <EmptyState title={m.portal.noEnrollmentTitle}>
          <p>{m.portal.noEnrollmentBody}</p>
        </EmptyState>
      </div>
    );
  }

  const [lessons, certificate] = await Promise.all([
    getPortalLessons(enrollment.programId, enrollment.id, locale),
    db.certificate.findUnique({ where: { enrollmentId: enrollment.id }, include: { pdfFile: true } }),
  ]);
  const allDone = lessons.length > 0 && lessons.every((l) => l.done);
  const done = lessons.filter((l) => l.done).length;
  const verifyUrl = certificate ? `${env.appUrl}/verify/${certificate.verificationCode}` : null;

  return (
    <div className="space-y-6">
      <h1 className="h2">{m.portal.navCertificate}</h1>

      {error === "1" && (
        <div role="alert" className="rounded-xl border border-danger-600/20 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-600">
          {m.common.error}
        </div>
      )}

      {allDone ? (
        <Card className="overflow-hidden">
          <div className="border-b border-line bg-ink px-6 py-8 text-center text-[#fff]">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">{m.portal.navCertificate}</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">{user.name}</p>
            <p className="mt-1 text-sm text-white/70">
              {enrollment.program.titleEn} · {m.portal.batchLabel} {enrollment.batchEnrollments[0]?.batch.code ?? "—"}
            </p>
          </div>
          <CardBody className="space-y-4 text-center">
            <Badge tone="success">{m.common.completed}</Badge>
            {certificate ? (
              <>
                <div className="space-y-1 text-sm text-ink-soft">
                  <p>
                    {m.portal.certificateSerial}: <span className="font-mono text-ink">{certificate.serial}</span>
                  </p>
                  <p>
                    {m.portal.certificateIssuedOn}: {formatDate(certificate.issuedAt, locale)}
                  </p>
                  {verifyUrl ? (
                    <p className="break-all">
                      {m.portal.certificateVerify}:{" "}
                      <a className="text-brand-700 underline underline-offset-2" href={verifyUrl} target="_blank" rel="noreferrer">
                        {verifyUrl}
                      </a>
                    </p>
                  ) : null}
                </div>
                {certificate.pdfFileId ? (
                  <ButtonLink href={`/api/files/${certificate.pdfFileId}`} variant="accent">
                    {m.portal.certificateDownload}
                  </ButtonLink>
                ) : (
                  <form action={issueCertificateAction}>
                    <input type="hidden" name="locale" value={locale} />
                    <SubmitButton pendingText={m.common.loading}>{m.portal.certificateGenerate}</SubmitButton>
                  </form>
                )}
              </>
            ) : (
              <form action={issueCertificateAction} className="space-y-3">
                <input type="hidden" name="locale" value={locale} />
                <p className="text-sm text-ink-soft">{m.portal.certificateReady}</p>
                <SubmitButton pendingText={m.common.loading}>{m.portal.certificateGenerate}</SubmitButton>
              </form>
            )}
            <p className="text-xs text-ink-soft">
              {m.portal.supportUntil}: {formatDate(enrollment.supportExpiresAt, locale)}
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-dashed border-line bg-paper px-6 py-10 text-center">
            <p className="font-medium text-ink">{m.portal.certificateLocked}</p>
            <p className="mt-1 text-sm text-ink-soft">
              {m.portal.lessonsDone.replace("{done}", String(done)).replace("{total}", String(lessons.length))}
            </p>
            <div className="mt-4">
              <ButtonLink href={`/${locale}/portal/lessons`}>{m.portal.navLessons}</ButtonLink>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
