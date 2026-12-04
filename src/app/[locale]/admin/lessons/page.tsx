import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { db } from "@/lib/db";
import { Badge, Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: "Lessons — Admin", robots: { index: false } };
}

export default async function AdminLessonsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await getCurrentUser();
  if (!user || !["OWNER", "TRAINER"].includes(user.role)) redirect(`/${locale}/admin`);
  const m = getMessages(locale);

  const lessons = await db.lesson.findMany({
    orderBy: { orderIndex: "asc" },
    include: { translations: true },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="h2">{m.admin.lessons}</h1>
        <p className="mt-1 text-sm text-ink-soft">
          {lessons.length} lessons · edit English and Kannada content
        </p>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-line bg-paper text-left text-xs uppercase tracking-wider text-ink-soft">
              <th className="px-5 py-3 font-medium">{m.admin.order}</th>
              <th className="px-5 py-3 font-medium">{m.admin.lessonTitle}</th>
              <th className="px-5 py-3 font-medium">{m.admin.minutes}</th>
              <th className="px-5 py-3 font-medium">KN</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {lessons.map((lesson) => {
              const en = lesson.translations.find((t) => t.locale === "en");
              const kn = lesson.translations.find((t) => t.locale === "kn");
              return (
                <tr key={lesson.id} className="hover:bg-paper/60">
                  <td className="px-5 py-3 text-ink-soft">{lesson.orderIndex}</td>
                  <td className="px-5 py-3">
                    <span className="font-medium text-ink">{en?.title ?? lesson.slug}</span>
                    <span className="block text-xs text-ink-soft">{lesson.slug}</span>
                  </td>
                  <td className="px-5 py-3 text-ink-soft">{lesson.minutes}</td>
                  <td className="px-5 py-3">
                    {kn ? <Badge tone="success">ಕನ್ನಡ</Badge> : <Badge tone="warn">Missing</Badge>}
                  </td>
                  <td className="px-5 py-3">
                    {lesson.isPublished ? <Badge tone="brand">{m.admin.published}</Badge> : <Badge tone="neutral">Draft</Badge>}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={`/${locale}/admin/lessons/${lesson.id}`}
                      className="text-sm font-medium text-brand-700 underline underline-offset-2"
                    >
                      {m.common.edit}
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
