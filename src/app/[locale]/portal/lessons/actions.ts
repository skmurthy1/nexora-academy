"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { writeAudit } from "@/lib/audit";

export async function markLessonComplete(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const slug = String(formData.get("slug") ?? "");

  const user = await getCurrentUser();
  if (!user) {
    redirect(`/${locale}/login?next=${encodeURIComponent(`/${locale}/portal/lessons/${slug}`)}`);
  }
  if (user.role !== "STUDENT") redirect(`/${locale}/admin`);

  const enrollment = await db.enrollment.findFirst({
    where: { userId: user.id, status: { in: ["ACTIVE", "COMPLETED"] } },
    orderBy: { activatedAt: "desc" },
  });
  if (!enrollment) redirect(`/${locale}/portal`);

  const lesson = await db.lesson.findFirst({
    where: { programId: enrollment.programId, slug, isPublished: true },
  });
  if (!lesson) redirect(`/${locale}/portal/lessons`);

  await db.lessonProgress.upsert({
    where: { enrollmentId_lessonId: { enrollmentId: enrollment.id, lessonId: lesson.id } },
    update: { status: "COMPLETED", completedAt: new Date() },
    create: {
      enrollmentId: enrollment.id,
      lessonId: lesson.id,
      status: "COMPLETED",
      completedAt: new Date(),
    },
  });

  const [total, doneCount] = await Promise.all([
    db.lesson.count({ where: { programId: enrollment.programId, isPublished: true } }),
    db.lessonProgress.count({ where: { enrollmentId: enrollment.id, status: "COMPLETED" } }),
  ]);

  if (doneCount >= total && enrollment.status === "ACTIVE") {
    await db.enrollment.update({
      where: { id: enrollment.id },
      data: { status: "COMPLETED", completedAt: new Date() },
    });
    await writeAudit({
      actorId: user.id,
      actorRole: user.role,
      action: "enrollment.completed",
      entityType: "Enrollment",
      entityId: enrollment.id,
    });
  }

  const next = await db.lesson.findFirst({
    where: {
      programId: enrollment.programId,
      isPublished: true,
      orderIndex: { gt: lesson.orderIndex },
    },
    orderBy: { orderIndex: "asc" },
  });

  revalidatePath(`/${locale}/portal`);
  revalidatePath(`/${locale}/portal/lessons`);
  redirect(next ? `/${locale}/portal/lessons/${next.slug}?done=1` : `/${locale}/portal/lessons/${slug}?done=1`);
}
