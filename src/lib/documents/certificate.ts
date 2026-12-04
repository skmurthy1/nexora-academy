import { randomBytes } from "node:crypto";
import { PDFDocument, StandardFonts } from "pdf-lib";
import QRCode from "qrcode";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { saveBufferAsFile } from "@/lib/storage";
import { writeAudit } from "@/lib/audit";
import { pdfColors, pdfDate, pdfSafe, embedLogo } from "./pdf";

export class CertificateNotEligibleError extends Error {
  constructor() {
    super("LESSONS_INCOMPLETE");
  }
}

function newSerial(now: Date) {
  const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
  return `NXS-CERT-${ym}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

function newVerificationCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(12);
  let code = "";
  for (const b of bytes) code += alphabet[b % alphabet.length];
  return `NX-${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8, 12)}`;
}

export async function issueCertificateForEnrollment(
  enrollmentId: string,
  actor?: { id: string; role: string },
) {
  const enrollment = await db.enrollment.findUnique({
    where: { id: enrollmentId },
    include: {
      program: true,
      user: true,
      batchEnrollments: { include: { batch: true }, take: 1 },
    },
  });
  if (!enrollment) throw new CertificateNotEligibleError();

  const [total, done] = await Promise.all([
    db.lesson.count({ where: { programId: enrollment.programId, isPublished: true } }),
    db.lessonProgress.count({ where: { enrollmentId, status: "COMPLETED" } }),
  ]);
  if (total === 0 || done < total) throw new CertificateNotEligibleError();

  const existing = await db.certificate.findUnique({ where: { enrollmentId } });
  if (existing?.pdfFileId) return existing;

  const now = new Date();
  const serial = existing?.serial ?? newSerial(now);
  const verificationCode = existing?.verificationCode ?? newVerificationCode();
  const verifyUrl = `${env.appUrl}/verify/${verificationCode}`;

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`Certificate ${serial} — Nexora Academy`);
  pdfDoc.setAuthor("Nexora Softwares");
  const page = pdfDoc.addPage([842, 595]);
  const helv = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helvBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const serif = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const serifBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const serifItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  const { width, height } = page.getSize();
  page.drawRectangle({
    x: 24,
    y: 24,
    width: width - 48,
    height: height - 48,
    borderColor: pdfColors.ink,
    borderWidth: 2,
  });
  page.drawRectangle({
    x: 32,
    y: 32,
    width: width - 64,
    height: height - 64,
    borderColor: pdfColors.line,
    borderWidth: 0.75,
  });

  const center = (text: string, y: number, font: typeof helv, size: number, color = pdfColors.ink) => {
    const t = pdfSafe(text);
    page.drawText(t, { x: (width - font.widthOfTextAtSize(t, size)) / 2, y, size, font, color });
  };

  center("NEXORA ACADEMY", height - 90, helvBold, 11);
  center("a Nexora Softwares training programme", height - 106, helv, 8.5, pdfColors.soft);
  const logo = await embedLogo(pdfDoc);
  if (logo) page.drawImage(logo, { x: width - 104, y: height - 104, width: 40, height: 40 });
  center("Certificate of Completion", height - 160, serifBold, 34);
  center("This certificate is proudly presented to", height - 195, serifItalic, 13, pdfColors.soft);
  center(enrollment.user.name, height - 240, serifBold, 28, pdfColors.ink);
  page.drawLine({
    start: { x: width / 2 - 150, y: height - 252 },
    end: { x: width / 2 + 150, y: height - 252 },
    thickness: 1,
    color: pdfColors.ink,
  });
  center(
    `for successfully completing all 10 lessons of the ${enrollment.program.titleEn} programme,`,
    height - 285,
    serif,
    12.5,
  );
  center("covering AI-assisted website, web app and full-stack software building.", height - 303, serif, 12.5);

  const batch = enrollment.batchEnrollments[0]?.batch;
  center(
    batch ? `Batch ${batch.code} · ${pdfDate(enrollment.activatedAt ?? now)}` : pdfDate(enrollment.activatedAt ?? now),
    height - 335,
    helv,
    9.5,
    pdfColors.soft,
  );

  const qrPng = await QRCode.toBuffer(verifyUrl, { margin: 1, width: 220 });
  const qrImage = await pdfDoc.embedPng(qrPng);
  page.drawImage(qrImage, { x: width - 150, y: 64, width: 96, height: 96 });

  const footerY = 96;
  page.drawText(pdfSafe(`Certificate ID: ${serial}`), {
    x: 64,
    y: footerY + 26,
    size: 9,
    font: helv,
    color: pdfColors.ink,
  });
  page.drawText(pdfSafe(`Issued: ${pdfDate(now)}`), {
    x: 64,
    y: footerY + 10,
    size: 9,
    font: helv,
    color: pdfColors.soft,
  });
  page.drawText(pdfSafe(`Verify at: ${verifyUrl}`), {
    x: 64,
    y: footerY - 6,
    size: 8,
    font: helv,
    color: pdfColors.soft,
  });

  page.drawLine({
    start: { x: width / 2 - 40, y: 122 },
    end: { x: width / 2 + 170, y: 122 },
    thickness: 0.75,
    color: pdfColors.faint,
  });
  page.drawText("Nexora Softwares · Bengaluru", {
    x: width / 2 - 35,
    y: 106,
    size: 8.5,
    font: helv,
    color: pdfColors.soft,
  });

  const bytes = Buffer.from(await pdfDoc.save());
  const file = await saveBufferAsFile({
    buffer: bytes,
    filename: `certificate-${serial}.pdf`,
    mime: "application/pdf",
    purpose: "CERTIFICATE",
  });

  const certificate = existing
    ? await db.certificate.update({ where: { id: existing.id }, data: { pdfFileId: file.id } })
    : await db.certificate.create({
        data: {
          enrollmentId,
          serial,
          verificationCode,
          pdfFileId: file.id,
          issuedAt: now,
        },
      });

  await writeAudit({
    actorId: actor?.id ?? null,
    actorRole: actor?.role ?? null,
    action: "certificate.issued",
    entityType: "Certificate",
    entityId: certificate.id,
    after: { serial, enrollmentId },
  });

  return certificate;
}
