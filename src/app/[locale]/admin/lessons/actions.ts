"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { writeAudit } from "@/lib/audit";

const translationSchema = z.object({
  title: z.string().trim().min(3).max(160),
  objective: z.string().trim().min(3).max(500),
  bodyMarkdown: z.string().min(20),
  homeworkMarkdown: z.string().optional().or(z.literal("")),
});

const lessonUpdateSchema = z.object({
  lessonId: z.string().min(1),
  orderIndex: z.coerce.number().int().min(1).max(100),
  minutes: z.coerce.number().int().min(1).max(300),
  isPublished: z.coerce.boolean().optional(),
  en: translationSchema,
  kn: z
    .object({
      title: z.string().trim().max(160).optional().or(z.literal("")),
      objective: z.string().trim().max(500).optional().or(z.literal("")),
      bodyMarkdown: z.string().optional().or(z.literal("")),
      homeworkMarkdown: z.string().optional().or(z.literal("")),
    })
    .optional(),
});

export async function saveLessonAction(formData: FormData) {
  const ui = String(formData.get("uiLocale") ?? "en");
  const user = await getCurrentUser();
  if (!user || !["OWNER", "TRAINER"].includes(user.role)) redirect(`/${ui}/admin`);

  const parsed = lessonUpdateSchema.safeParse({
    lessonId: formData.get("lessonId"),
    orderIndex: formData.get("orderIndex"),
    minutes: formData.get("minutes"),
    isPublished: formData.get("isPublished") === "on" || formData.get("isPublished") === "true",
    en: {
      title: formData.get("title_en"),
      objective: formData.get("objective_en"),
      bodyMarkdown: formData.get("body_en"),
      homeworkMarkdown: formData.get("homework_en") ?? "",
    },
    kn: {
      title: formData.get("title_kn") ?? "",
      objective: formData.get("objective_kn") ?? "",
      bodyMarkdown: formData.get("body_kn") ?? "",
      homeworkMarkdown: formData.get("homework_kn") ?? "",
    },
  });

  const lessonId = String(formData.get("lessonId") ?? "");
  if (!parsed.success) redirect(`/${ui}/admin/lessons/${lessonId}?error=1`);

  const lesson = await db.lesson.findUnique({
    where: { id: parsed.data.lessonId },
    include: { translations: true },
  });
  if (!lesson) redirect(`/${ui}/admin/lessons`);

  const before = {
    orderIndex: lesson.orderIndex,
    minutes: lesson.minutes,
    isPublished: lesson.isPublished,
    translations: lesson.translations.map((t) => ({ locale: t.locale, title: t.title })),
  };

  await db.lesson.update({
    where: { id: lesson.id },
    data: {
      orderIndex: parsed.data.orderIndex,
      minutes: parsed.data.minutes,
      isPublished: parsed.data.isPublished ?? true,
    },
  });

  const en = parsed.data.en;
  await db.lessonTranslation.upsert({
    where: { lessonId_locale: { lessonId: lesson.id, locale: "en" } },
    update: {
      title: en.title,
      objective: en.objective,
      bodyMarkdown: en.bodyMarkdown,
      homeworkMarkdown: en.homeworkMarkdown || null,
      translationStatus: "published",
    },
    create: {
      lessonId: lesson.id,
      locale: "en",
      title: en.title,
      objective: en.objective,
      bodyMarkdown: en.bodyMarkdown,
      homeworkMarkdown: en.homeworkMarkdown || null,
    },
  });

  const kn = parsed.data.kn;
  if (kn?.title) {
    const knTranslation = translationSchema.safeParse({
      title: kn.title,
      objective: kn.objective || kn.title,
      bodyMarkdown: kn.bodyMarkdown || "",
      homeworkMarkdown: kn.homeworkMarkdown ?? "",
    });
    if (knTranslation.success) {
      await db.lessonTranslation.upsert({
        where: { lessonId_locale: { lessonId: lesson.id, locale: "kn" } },
        update: {
          title: knTranslation.data.title,
          objective: knTranslation.data.objective,
          bodyMarkdown: knTranslation.data.bodyMarkdown,
          homeworkMarkdown: knTranslation.data.homeworkMarkdown || null,
          translationStatus: "published",
        },
        create: {
          lessonId: lesson.id,
          locale: "kn",
          title: knTranslation.data.title,
          objective: knTranslation.data.objective,
          bodyMarkdown: knTranslation.data.bodyMarkdown,
          homeworkMarkdown: knTranslation.data.homeworkMarkdown || null,
        },
      });
    }
  }

  await writeAudit({
    actorId: user.id,
    actorRole: user.role,
    action: "lesson.updated",
    entityType: "Lesson",
    entityId: lesson.id,
    before,
    after: { orderIndex: parsed.data.orderIndex, minutes: parsed.data.minutes },
  });

  revalidatePath(`/${ui}/admin/lessons`);
  revalidatePath(`/${ui}/portal/lessons`);
  redirect(`/${ui}/admin/lessons/${lesson.id}?saved=1`);
}
