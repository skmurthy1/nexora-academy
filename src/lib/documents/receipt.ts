import { PDFDocument, StandardFonts } from "pdf-lib";
import { db } from "@/lib/db";
import { getAppSettings } from "@/lib/settings";
import { saveBufferAsFile } from "@/lib/storage";
import { writeAudit } from "@/lib/audit";
import { paiseToInr, pdfColors, pdfDate, pdfSafe, embedLogo } from "./pdf";

export async function issueReceiptPdf(receiptId: string, actor?: { id: string; role: string }) {
  const receipt = await db.receipt.findUnique({
    where: { id: receiptId },
    include: {
      payment: { include: { application: { include: { program: true } } } },
    },
  });
  if (!receipt) return null;
  if (receipt.pdfFileId) {
    return db.fileAsset.findUnique({ where: { id: receipt.pdfFileId } });
  }

  const settings = await getAppSettings();
  const app = receipt.payment.application;

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`Receipt ${receipt.number} — Nexora Academy`);
  pdfDoc.setAuthor(settings.legalName);
  const page = pdfDoc.addPage([595, 842]);
  const helv = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helvBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const { width, height } = page.getSize();
  const left = 48;
  const right = width - 48;

  page.drawRectangle({ x: 0, y: height - 110, width, height: 110, color: pdfColors.ink });
  const logo = await embedLogo(pdfDoc);
  if (logo) page.drawImage(logo, { x: right - 30, y: height - 104, width: 30, height: 30 });
  page.drawText("NEXORA ACADEMY", { x: left, y: height - 52, size: 16, font: helvBold, color: pdfColors.line });
  page.drawText(pdfSafe(settings.legalName), { x: left, y: height - 70, size: 9, font: helv, color: pdfColors.faint });
  page.drawText(pdfSafe(settings.address), { x: left, y: height - 84, size: 8, font: helv, color: pdfColors.faint });
  const gstinText = `GSTIN: ${settings.gstin}`;
  page.drawText(pdfSafe(gstinText), {
    x: right - helv.widthOfTextAtSize(pdfSafe(gstinText), 9),
    y: height - 52,
    size: 9,
    font: helv,
    color: pdfColors.line,
  });
  page.drawText("TAX INVOICE / RECEIPT", {
    x: right - helvBold.widthOfTextAtSize("TAX INVOICE / RECEIPT", 9),
    y: height - 68,
    size: 9,
    font: helvBold,
    color: pdfColors.line,
  });

  let y = height - 150;
  const label = (text: string, x: number, yy: number, color = pdfColors.soft) =>
    page.drawText(pdfSafe(text), { x, y: yy, size: 8.5, font: helv, color });
  const value = (text: string, x: number, yy: number, size = 10, bold = false) =>
    page.drawText(pdfSafe(text), { x, y: yy, size, font: bold ? helvBold : helv, color: pdfColors.ink });

  label("Receipt number", left, y);
  label("Issued on", left + 200, y);
  label("Payment reference", left, y - 26);
  y -= 12;
  value(receipt.number, left, y, 10, true);
  value(pdfDate(receipt.issuedAt), left + 200, y);
  value(receipt.payment.reference, left, y - 26, 10, true);
  if (receipt.payment.utrNumber) {
    label("UTR", left + 200, y - 14);
    value(receipt.payment.utrNumber, left + 200, y - 26);
  }

  y -= 62;
  label("Billed to", left, y);
  y -= 14;
  value(app.fullName, left, y, 11, true);
  y -= 14;
  page.drawText(pdfSafe(`${app.email} · ${app.phone}`), { x: left, y, size: 9, font: helv, color: pdfColors.soft });

  y -= 34;
  page.drawRectangle({ x: left, y: y - 4, width: right - left, height: 22, color: pdfColors.line });
  page.drawText("Description", { x: left + 8, y: y + 2, size: 8.5, font: helvBold, color: pdfColors.ink });
  page.drawText("SAC", { x: left + 330, y: y + 2, size: 8.5, font: helvBold, color: pdfColors.ink });
  page.drawText("Amount", { x: left + 400, y: y + 2, size: 8.5, font: helvBold, color: pdfColors.ink });

  y -= 30;
  const description = `${app.program.titleEn} — 10-lesson programme, 12 months support`;
  page.drawText(pdfSafe(description), { x: left + 8, y, size: 9, font: helv, color: pdfColors.ink });
  page.drawText(receipt.sacCode, { x: left + 330, y, size: 9, font: helv, color: pdfColors.ink });
  page.drawText(paiseToInr(receipt.totalPaise), { x: left + 400, y, size: 9, font: helv, color: pdfColors.ink });

  const row = (text: string, amountPaise: number, yy: number, bold = false) => {
    const amount = paiseToInr(amountPaise);
    page.drawText(pdfSafe(text), {
      x: right - 180,
      y: yy,
      size: bold ? 10 : 9,
      font: bold ? helvBold : helv,
      color: bold ? pdfColors.ink : pdfColors.soft,
    });
    page.drawText(amount, {
      x: right - helv.widthOfTextAtSize(amount, bold ? 10 : 9),
      y: yy,
      size: bold ? 10 : 9,
      font: bold ? helvBold : helv,
      color: pdfColors.ink,
    });
  };

  y -= 40;
  page.drawLine({ start: { x: left, y: y + 16 }, end: { x: right, y: y + 16 }, thickness: 0.75, color: pdfColors.line });
  row("Taxable value", receipt.taxablePaise, y);
  row(`CGST @ ${settings.gstRate / 2}%`, receipt.cgstPaise, y - 18);
  row(`SGST @ ${settings.gstRate / 2}%`, receipt.sgstPaise, y - 36);
  if (receipt.igstPaise > 0) row(`IGST @ ${settings.gstRate}%`, receipt.igstPaise, y - 54);
  y -= receipt.igstPaise > 0 ? 76 : 58;
  page.drawLine({ start: { x: right - 200, y: y + 18 }, end: { x: right, y: y + 18 }, thickness: 1, color: pdfColors.ink });
  row("Total paid", receipt.totalPaise, y, true);

  page.drawText(
    pdfSafe(
      `Payment received via UPI (${receipt.payment.reference}). Place of supply: ${receipt.placeOfSupply}. Fees are inclusive of ${settings.gstRate}% GST.`,
    ),
    { x: left, y: 96, size: 8, font: helv, color: pdfColors.soft, maxWidth: right - left },
  );
  page.drawText("This is a computer-generated receipt. For support, contact " + settings.supportPhone + ".", {
    x: left,
    y: 80,
    size: 8,
    font: helv,
    color: pdfColors.soft,
  });

  const bytes = Buffer.from(await pdfDoc.save());
  const file = await saveBufferAsFile({
    buffer: bytes,
    filename: `receipt-${receipt.number.replace(/[^\w.-]+/g, "-")}.pdf`,
    mime: "application/pdf",
    purpose: "RECEIPT",
  });

  await db.receipt.update({ where: { id: receipt.id }, data: { pdfFileId: file.id } });
  await writeAudit({
    actorId: actor?.id ?? null,
    actorRole: actor?.role ?? null,
    action: "receipt.pdf_issued",
    entityType: "Receipt",
    entityId: receipt.id,
    after: { number: receipt.number, fileId: file.id },
  });

  return file;
}
