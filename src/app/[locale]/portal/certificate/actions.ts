"use server";

import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { getActiveEnrollment, getPortalLessons } from "@/lib/portal-data";
import { CertificateNotEligibleError, issueCertificateForEnrollment } from "@/lib/documents/certificate";

export async function issueCertificateAction(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  const user = await requireStudent(locale);
  const enrollment = await getActiveEnrollment(user.id);
  if (!enrollment) redirect(`/${locale}/portal/certificate`);

  const lessons = await getPortalLessons(enrollment.programId, enrollment.id, locale);
  const allDone = lessons.length > 0 && lessons.every((l) => l.done);
  if (!allDone) redirect(`/${locale}/portal/certificate`);

  let fileId: string | null = null;
  try {
    const certificate = await issueCertificateForEnrollment(enrollment.id, {
      id: user.id,
      role: user.role,
    });
    fileId = certificate.pdfFileId;
  } catch (error) {
    if (!(error instanceof CertificateNotEligibleError)) throw error;
    redirect(`/${locale}/portal/certificate?error=1`);
  }

  if (!fileId) redirect(`/${locale}/portal/certificate?error=1`);
  redirect(`/api/files/${fileId}`);
}
