import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { getActiveEnrollment, getPortalLessons } from "@/lib/portal-data";
import { getAppSettings } from "@/lib/settings";
import { db } from "@/lib/db";
import { formatDate, daysLeft } from "@/lib/utils";
import { Badge, Card, CardBody, EmptyState, Stat } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { downloadReceiptAction } from "./receipt-actions";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getMessages(locale).portal.navDashboard, robots: { index: false } };
}

export default async function PortalDashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await requireStudent(locale);
  const m = getMessages(locale);
  const settings = await getAppSettings();
  const enrollment = await getActiveEnrollment(user.id);

  if (!enrollment) {
    return (
      <div className="space-y-6">
        <h1 className="h2">{m.portal.welcome}, {user.name.split(" ")[0]}</h1>
        <EmptyState title={m.portal.noEnrollmentTitle}>
          <p>{m.portal.noEnrollmentBody}</p>
          <div className="mt-4">
            <ButtonLink href={settings.whatsappUrl} target="_blank" rel="noreferrer" variant="accent">
              {m.common.whatsapp}
            </ButtonLink>
          </div>
        </EmptyState>
      </div>
    );
  }

  const lessons = await getPortalLessons(enrollment.programId, enrollment.id, locale);
  const receipt = await db.receipt.findFirst({
    where: { enrollmentId: enrollment.id },
    include: { pdfFile: true },
  });
  const done = lessons.filter((l) => l.done).length;
  const total = lessons.length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const next = lessons.find((l) => !l.done);
  const batch = enrollment.batchEnrollments[0]?.batch;
  const remaining = daysLeft(enrollment.supportExpiresAt);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="h2">{m.portal.welcome}, {user.name.split(" ")[0]}</h1>
        <p className="mt-1 text-sm text-ink-soft">
          {m.portal.lessonsDone.replace("{done}", String(done)).replace("{total}", String(total))}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label={m.portal.progress} value={`${percent}%`} hint={`${done}/${total}`} />
        <Stat
          label={m.portal.supportUntil}
          value={formatDate(enrollment.supportExpiresAt, locale)}
          hint={m.portal.daysLeft.replace("{n}", String(remaining))}
        />
        <Stat
          label={m.portal.batchLabel}
          value={batch ? batch.code : "—"}
          hint={batch ? `${batch.name} · ${batch.mode.toLowerCase()}` : m.portal.noBatch}
        />
      </div>

      <Card>
        <CardBody className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-ink">
              {done === total && total > 0 ? m.portal.allDone : next ? m.portal.nextLesson : m.portal.startCourse}
            </h2>
            <Badge tone={percent === 100 ? "success" : "brand"}>{percent}%</Badge>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-paper" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${percent}%` }} />
          </div>
          {next ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium text-ink">
                  {next.orderIndex}. {next.title}
                </p>
                <p className="mt-0.5 text-sm text-ink-soft">{next.objective}</p>
              </div>
              <ButtonLink href={`/${locale}/portal/lessons/${next.slug}`}>
                {done === 0 ? m.portal.startCourse : m.portal.nextLesson}
              </ButtonLink>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-soft">{m.portal.allDone}</p>
              <ButtonLink href={`/${locale}/portal/certificate`} variant="accent">
                {m.portal.navCertificate}
              </ButtonLink>
            </div>
          )}
          <Link href={`/${locale}/portal/lessons`} className="inline-block text-sm font-medium text-brand-700 underline underline-offset-2">
            {m.portal.navLessons}
          </Link>
        </CardBody>
      </Card>

      <Card>
        <CardBody className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-ink">{m.portal.receiptTitle}</h2>
            <p className="mt-0.5 text-sm text-ink-soft">
              {receipt
                ? `${receipt.number} · ${formatDate(receipt.issuedAt, locale)}`
                : m.portal.receiptPending}
            </p>
          </div>
          {receipt ? (
            receipt.pdfFileId ? (
              <ButtonLink href={`/api/files/${receipt.pdfFileId}`}>{m.portal.receiptDownload}</ButtonLink>
            ) : (
              <form action={downloadReceiptAction}>
                <input type="hidden" name="locale" value={locale} />
                <input type="hidden" name="receiptId" value={receipt.id} />
                <SubmitButton pendingText={m.common.loading}>{m.portal.receiptDownload}</SubmitButton>
              </form>
            )
          ) : null}
        </CardBody>
      </Card>
    </div>
  );
}
