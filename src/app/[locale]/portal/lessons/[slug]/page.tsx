import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { getCurrentUser } from "@/lib/auth/session";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { getActiveEnrollment, getPortalLessons } from "@/lib/portal-data";
import { Badge, Card, CardBody } from "@/components/ui/card";
import { SubmitButton } from "@/components/ui/submit-button";
import { LessonMarkdown } from "@/components/portal/lesson-markdown";
import { markLessonComplete } from "../actions";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale);
  const user = await getCurrentUser();
  if (!user || user.role !== "STUDENT") return { title: m.portal.navLessons, robots: { index: false } };
  const enrollment = await getActiveEnrollment(user.id);
  if (!enrollment) return { title: m.portal.navLessons, robots: { index: false } };
  const lessons = await getPortalLessons(enrollment.programId, enrollment.id, locale);
  const lesson = lessons.find((l) => l.slug === slug);
  return { title: lesson ? lesson.title : m.portal.navLessons, robots: { index: false } };
}

export default async function PortalLessonPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ done?: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const { done } = await searchParams;
  const user = await requireStudent(locale);
  const m = getMessages(locale);
  const enrollment = await getActiveEnrollment(user.id);
  if (!enrollment) notFound();

  const lessons = await getPortalLessons(enrollment.programId, enrollment.id, locale);
  const index = lessons.findIndex((l) => l.slug === slug);
  if (index === -1) notFound();
  const lesson = lessons[index];
  const prev = index > 0 ? lessons[index - 1] : null;
  const next = index < lessons.length - 1 ? lessons[index + 1] : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <Link href={`/${locale}/portal/lessons`} className="text-ink-soft hover:text-ink">
          ← {m.portal.navLessons}
        </Link>
        <span className="text-ink-soft">
          {lesson.orderIndex} / {lessons.length} · {lesson.minutes} {m.portal.minutes}
        </span>
      </div>

      {done === "1" && (
        <div role="status" className="rounded-xl border border-success-600/20 bg-success-50 px-4 py-3 text-sm font-medium text-success-600">
          {lesson.done ? m.portal.lessonCompleted : m.common.success}
        </div>
      )}

      <div>
        <h1 className="h2">{lesson.title}</h1>
        {lesson.objective && <p className="mt-2 text-sm text-ink-soft">{lesson.objective}</p>}
        {lesson.isFallback && (
          <p className="mt-3 rounded-xl border border-warn-600/20 bg-warn-50 px-4 py-3 text-sm text-warn-600">
            {m.portal.lessonFallback}
          </p>
        )}
      </div>

      <Card>
        <CardBody>
          <LessonMarkdown markdown={lesson.bodyMarkdown} />
        </CardBody>
      </Card>

      {lesson.homeworkMarkdown && (
        <Card>
          <CardBody className="space-y-3">
            <h2 className="text-base font-semibold text-ink">{m.portal.lessonHomework}</h2>
            <LessonMarkdown markdown={lesson.homeworkMarkdown} />
          </CardBody>
        </Card>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {prev && (
            <Link href={`/${locale}/portal/lessons/${prev.slug}`} className="text-sm font-medium text-brand-700 underline underline-offset-2">
              ← {m.portal.lessonPrev}
            </Link>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {lesson.done ? (
            <>
              <Badge tone="success">{m.portal.lessonCompleted}</Badge>
              {next && (
                <Link href={`/${locale}/portal/lessons/${next.slug}`} className="text-sm font-medium text-brand-700 underline underline-offset-2">
                  {m.portal.lessonNext} →
                </Link>
              )}
              {!next && (
                <Link href={`/${locale}/portal/certificate`} className="text-sm font-medium text-brand-700 underline underline-offset-2">
                  {m.portal.navCertificate} →
                </Link>
              )}
            </>
          ) : (
            <form action={markLessonComplete}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="slug" value={lesson.slug} />
              <SubmitButton pendingText={m.common.loading}>{m.portal.lessonMarkDone}</SubmitButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
