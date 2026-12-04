import nodemailer, { type Transporter } from "nodemailer";
import { db } from "@/lib/db";
import { env } from "@/lib/env";

let transporter: Transporter | null = null;

function getTransport() {
  if (!env.smtpHost) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpPort === 465,
      auth: env.smtpUser ? { user: env.smtpUser, pass: env.smtpPass } : undefined,
    });
  }
  return transporter;
}

export type EmailInput = {
  to: string;
  template: string;
  subject: string;
  html: string;
  text?: string;
  dedupeKey?: string;
  payload?: Record<string, unknown>;
};

export async function sendEmail(input: EmailInput) {
  const log = await db.emailLog.create({
    data: {
      to: input.to,
      template: input.template,
      payload: (input.payload ?? undefined) as never,
      dedupeKey: input.dedupeKey,
    },
  });

  const transport = getTransport();
  if (!transport) {
    console.log(`\n[email:dev] To: ${input.to}\n[email:dev] Subject: ${input.subject}\n[email:dev] ${input.text ?? input.html.replace(/<[^>]+>/g, " ").slice(0, 400)}\n`);
    await db.emailLog.update({
      where: { id: log.id },
      data: { status: "SENT", sentAt: new Date(), attempts: 1 },
    });
    return { ok: true };
  }

  try {
    await transport.sendMail({
      from: env.smtpFrom,
      to: input.to,
      subject: input.subject,
      html: input.html,
      text: input.text,
    });
    await db.emailLog.update({
      where: { id: log.id },
      data: { status: "SENT", sentAt: new Date(), attempts: 1 },
    });
    return { ok: true };
  } catch (error) {
    await db.emailLog.update({
      where: { id: log.id },
      data: { status: "FAILED", error: String(error).slice(0, 500), attempts: 1 },
    });
    return { ok: false, error };
  }
}

export function emailLayout(params: { title: string; body: string; cta?: { label: string; url: string } }) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f4f6fb;font-family:Segoe UI,Arial,sans-serif;color:#101828">
  <div style="max-width:600px;margin:0 auto;padding:32px 20px">
    <div style="background:#0b1220;color:#fff;border-radius:16px 16px 0 0;padding:22px 28px">
      <img src="${env.appUrl}/logo.png" alt="Nexora Academy" width="36" height="36" style="border-radius:10px;vertical-align:middle;margin-right:12px" />
      <span style="font-size:13px;letter-spacing:2px;color:#93a4c3;vertical-align:middle">NEXORA ACADEMY</span>
      <div style="font-size:20px;font-weight:600;margin-top:8px">${params.title}</div>
    </div>
    <div style="background:#fff;padding:28px;border-radius:0 0 16px 16px;border:1px solid #e6eaf2;border-top:0">
      ${params.body}
      ${
        params.cta
          ? `<div style="margin-top:24px"><a href="${params.cta.url}" style="background:#1d4ed8;color:#fff;text-decoration:none;padding:12px 22px;border-radius:10px;display:inline-block;font-weight:600">${params.cta.label}</a></div><p style="color:#667085;font-size:12px;margin-top:18px">If the button does not work, copy this link: ${params.cta.url}</p>`
          : ""
      }
      <p style="color:#667085;font-size:12px;margin-top:24px">Nexora Softwares · Bangalore · support@nexorasoftwares.com</p>
    </div>
  </div></body></html>`;
}
