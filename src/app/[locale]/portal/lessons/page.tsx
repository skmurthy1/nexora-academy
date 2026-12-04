import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { getActiveEnrollment, getPortalLessons } from "@/lib/portal-data";
import { Badge, Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getMessages(locale).portal.navLessons, robots: { index: false } };
}

export default async function PortalLessonsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await requireStudent(locale);
  const m = getMessages(locale);
  const enrollment = await getActiveEnrollment(user.id);

  if (!enrollment) {
    return (
      <div className="space-y-4">
        <h1 className="h2">{m.portal.navLessons}</h1>
        <p className="text-sm text-ink-soft">{m.portal.noEnrollmentBody}</p>
      </div>
    );
  }

  const lessons = await getPortalLessons(enrollment.programId, enrollment.id, locale);
  const done = lessons.filter((l) => l.done).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="h2">{m.portal.navLessons}</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {m.portal.lessonsDone.replace("{done}", String(done)).replace("{total}", String(lessons.length))}
          </p>
        </div>
        <div className="h-2 w-40 overflow-hidden rounded-full bg-paper">
          <div
            className="h-full rounded-full bg-brand-600"
            style={{ width: `${lessons.length ? Math.round((done / lessons.length) * 100) : 0}%` }}
          />
        </div>
      </div>

      <Card className="divide-y divide-line">
        {lessons.map((lesson) => (
          <Link
            key={lesson.id}
            href={`/${locale}/portal/lessons/${lesson.slug}`}
            className="flex items-center gap-4 px-5 py-4 transition hover:bg-paper sm:px-6"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-sm font-semibold text-ink-soft">
              {lesson.orderIndex}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium text-ink">{lesson.title}</span>
              <span className="block truncate text-xs text-ink-soft">
                {lesson.minutes} {m.portal.minutes}
              </span>
            </span>
            {lesson.done ? (
              <Badge tone="success">{m.portal.doneBadge}</Badge>
            ) : (
              <Badge tone="neutral">{m.common.pending}</Badge>
            )}
          </Link>
        ))}
      </Card>
    </div>
  );
}
