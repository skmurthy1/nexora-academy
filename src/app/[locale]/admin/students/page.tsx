import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { db } from "@/lib/db";
import { formatDate, daysLeft } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

const statusTone: Record<string, "success" | "warn" | "danger" | "neutral"> = {
  ACTIVE: "success",
  COMPLETED: "success",
  SUSPENDED: "warn",
  REFUNDED: "danger",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: "Students — Admin", robots: { index: false } };
}

export default async function AdminStudentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await getCurrentUser();
  if (!user || !["OWNER", "TRAINER"].includes(user.role)) redirect(`/${locale}/admin`);
  const m = getMessages(locale);

  const enrollments = await db.enrollment.findMany({
    orderBy: { activatedAt: "desc" },
    include: {
      user: true,
      program: true,
      batchEnrollments: { include: { batch: true }, take: 1 },
      _count: { select: { progress: { where: { status: "COMPLETED" } } } },
    },
  });

  const lessonTotals = new Map(
    await Promise.all(
      [...new Set(enrollments.map((e) => e.programId))].map(async (programId) => {
        const count = await db.lesson.count({ where: { programId, isPublished: true } });
        return [programId, count] as const;
      }),
    ),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="h2">{m.admin.students}</h1>
        <p className="mt-1 text-sm text-ink-soft">
          {enrollments.filter((e) => e.status === "ACTIVE").length} active · {enrollments.length} total enrollments
        </p>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-line bg-paper text-left text-xs uppercase tracking-wider text-ink-soft">
              <th className="px-5 py-3 font-medium">Student</th>
              <th className="px-5 py-3 font-medium">Contact</th>
              <th className="px-5 py-3 font-medium">{m.portal.batchLabel}</th>
              <th className="px-5 py-3 font-medium">{m.portal.progress}</th>
              <th className="px-5 py-3 font-medium">{m.portal.supportUntil}</th>
              <th className="px-5 py-3 font-medium">{m.common.status}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {enrollments.map((enrollment) => {
              const total = lessonTotals.get(enrollment.programId) ?? 0;
              const done = enrollment._count.progress;
              const batch = enrollment.batchEnrollments[0]?.batch;
              return (
                <tr key={enrollment.id} className="hover:bg-paper/60">
                  <td className="px-5 py-3">
                    <span className="block font-medium text-ink">{enrollment.user.name}</span>
                    <span className="block text-xs text-ink-soft">{enrollment.program.titleEn}</span>
                  </td>
                  <td className="px-5 py-3 text-ink-soft">
                    <span className="block">{enrollment.user.email}</span>
                    <span className="block text-xs">{enrollment.user.phone ?? "—"}</span>
                  </td>
                  <td className="px-5 py-3 text-ink-soft">{batch ? batch.code : "—"}</td>
                  <td className="px-5 py-3 text-ink-soft">
                    {done} / {total}
                    <span className="block text-xs">{total ? Math.round((done / total) * 100) : 0}%</span>
                  </td>
                  <td className="px-5 py-3 text-ink-soft">
                    {formatDate(enrollment.supportExpiresAt, locale)}
                    <span className="block text-xs">{daysLeft(enrollment.supportExpiresAt)} days</span>
                  </td>
                  <td className="px-5 py-3">
                    <Badge tone={statusTone[enrollment.status] ?? "neutral"}>{enrollment.status.toLowerCase()}</Badge>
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
