import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { db } from "@/lib/db";
import { Card, CardBody } from "@/components/ui/card";
import { Field, Input, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { saveLessonAction } from "../actions";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: "Edit lesson — Admin", robots: { index: false } };
}

export default async function AdminLessonEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  const { saved, error } = await searchParams;
  const user = await getCurrentUser();
  if (!user || !["OWNER", "TRAINER"].includes(user.role)) redirect(`/${locale}/admin`);
  const m = getMessages(locale);

  const lesson = await db.lesson.findUnique({
    where: { id },
    include: { translations: true },
  });
  if (!lesson) notFound();

  const en = lesson.translations.find((t) => t.locale === "en");
  const kn = lesson.translations.find((t) => t.locale === "kn");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href={`/${locale}/admin/lessons`} className="text-sm text-ink-soft hover:text-ink">
            ← {m.admin.lessons}
          </Link>
          <h1 className="h2 mt-1">{en?.title ?? lesson.slug}</h1>
          <p className="text-sm text-ink-soft">{lesson.slug}</p>
        </div>
      </div>

      {saved === "1" && (
        <div role="status" className="rounded-xl border border-success-600/20 bg-success-50 px-4 py-3 text-sm font-medium text-success-600">
          {m.admin.saved}
        </div>
      )}
      {error === "1" && (
        <div role="alert" className="rounded-xl border border-danger-600/20 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-600">
          {m.common.error}
        </div>
      )}

      <form action={saveLessonAction} className="space-y-6">
        <input type="hidden" name="uiLocale" value={locale} />
        <input type="hidden" name="lessonId" value={lesson.id} />

        <Card>
          <CardBody className="grid gap-4 sm:grid-cols-3">
            <Field label={m.admin.order}>
              <Input name="orderIndex" type="number" min={1} max={100} defaultValue={lesson.orderIndex} required />
            </Field>
            <Field label={m.admin.minutes}>
              <Input name="minutes" type="number" min={1} max={300} defaultValue={lesson.minutes} required />
            </Field>
            <label className="flex items-end gap-2 pb-2.5 text-sm text-ink">
              <input type="checkbox" name="isPublished" defaultChecked={lesson.isPublished} className="size-4 rounded border-line" />
              {m.admin.published}
            </label>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="space-y-4">
            <h2 className="text-base font-semibold text-ink">English</h2>
            <Field label={m.admin.lessonTitle}>
              <Input name="title_en" defaultValue={en?.title ?? ""} required minLength={3} maxLength={160} />
            </Field>
            <Field label={m.admin.objective}>
              <Input name="objective_en" defaultValue={en?.objective ?? ""} required minLength={3} maxLength={500} />
            </Field>
            <Field label={m.admin.body}>
              <Textarea name="body_en" defaultValue={en?.bodyMarkdown ?? ""} required rows={18} className="font-mono text-[13px]" />
            </Field>
            <Field label={m.admin.homework}>
              <Textarea name="homework_en" defaultValue={en?.homeworkMarkdown ?? ""} rows={6} className="font-mono text-[13px]" />
            </Field>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="space-y-4">
            <h2 className="text-base font-semibold text-ink">ಕನ್ನಡ (Kannada)</h2>
            <Field label={m.admin.lessonTitle} hint="Leave the title empty to keep the English fallback.">
              <Input name="title_kn" defaultValue={kn?.title ?? ""} maxLength={160} />
            </Field>
            <Field label={m.admin.objective}>
              <Input name="objective_kn" defaultValue={kn?.objective ?? ""} maxLength={500} />
            </Field>
            <Field label={m.admin.body}>
              <Textarea name="body_kn" defaultValue={kn?.bodyMarkdown ?? ""} rows={14} className="font-mono text-[13px]" />
            </Field>
            <Field label={m.admin.homework}>
              <Textarea name="homework_kn" defaultValue={kn?.homeworkMarkdown ?? ""} rows={5} className="font-mono text-[13px]" />
            </Field>
          </CardBody>
        </Card>

        <div className="flex justify-end">
          <SubmitButton pendingText={m.common.loading}>{m.admin.saveLesson}</SubmitButton>
        </div>
      </form>
    </div>
  );
}
