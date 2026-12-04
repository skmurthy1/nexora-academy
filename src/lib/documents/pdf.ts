import { readFileSync } from "node:fs";
import path from "node:path";
import { rgb, type PDFDocument, type PDFImage } from "pdf-lib";

export const pdfColors = {
  ink: rgb(0.06, 0.1, 0.17),
  soft: rgb(0.42, 0.46, 0.53),
  faint: rgb(0.72, 0.75, 0.79),
  line: rgb(0.87, 0.89, 0.92),
  brand: rgb(0.18, 0.44, 0.93),
  success: rgb(0.05, 0.5, 0.32),
};

// Standard PDF fonts cover WinAnsi only; replace anything outside it.
export function pdfSafe(text: string) {
  return text.replace(/[^\x20-\x7E\u00A0-\u00FF]/g, "?");
}

export function paiseToInr(paise: number) {
  return `INR ${(paise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function pdfDate(value: Date) {
  return value.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export async function embedLogo(doc: PDFDocument): Promise<PDFImage | null> {
  try {
    return await doc.embedPng(readFileSync(path.join(process.cwd(), "public", "logo.png")));
  } catch {
    return null;
  }
}
