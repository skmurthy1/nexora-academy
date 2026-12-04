import { db } from "@/lib/db";

export async function getActiveEnrollment(userId: string) {
  return db.enrollment.findFirst({
    where: { userId, status: { in: ["ACTIVE", "COMPLETED"] } },
    include: {
      program: true,
      batchEnrollments: { include: { batch: true }, take: 1 },
    },
    orderBy: { activatedAt: "desc" },
  });
}

export type PortalLesson = {
  id: string;
  slug: string;
  orderIndex: number;
  minutes: number;
  title: string;
  objective: string;
  bodyMarkdown: string;
  homeworkMarkdown: string | null;
  done: boolean;
  isFallback: boolean;
};

export async function getPortalLessons(
  programId: string,
  enrollmentId: string,
  locale: string,
): Promise<PortalLesson[]> {
  const lessons = await db.lesson.findMany({
    where: { programId, isPublished: true },
    orderBy: { orderIndex: "asc" },
    include: { translations: true },
  });
  const progress = await db.lessonProgress.findMany({
    where: { enrollmentId, status: "COMPLETED" },
    select: { lessonId: true },
  });
  const doneIds = new Set(progress.map((p) => p.lessonId));

  return lessons.map((lesson) => {
    const exact = lesson.translations.find((t) => t.locale === locale);
    const fallback = lesson.translations.find((t) => t.locale === "en");
    const tr = exact ?? fallback;
    return {
      id: lesson.id,
      slug: lesson.slug,
      orderIndex: lesson.orderIndex,
      minutes: lesson.minutes,
      title: tr?.title ?? lesson.slug,
      objective: tr?.objective ?? "",
      bodyMarkdown: tr?.bodyMarkdown ?? "",
      homeworkMarkdown: tr?.homeworkMarkdown ?? null,
      done: doneIds.has(lesson.id),
      isFallback: !exact && locale !== "en",
    };
  });
}
