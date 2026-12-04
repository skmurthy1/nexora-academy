import { randomBytes, createHash } from "node:crypto";
import { db } from "@/lib/db";
import { getAppSettings } from "@/lib/settings";
import { splitGstInclusive } from "@/lib/money";
import { hashPassword } from "@/lib/auth/password";
import { canTransitionPayment, canTransitionApplication } from "./state-machine";
import { generateTempPassword } from "./reference";
import { saveUploadedFile } from "@/lib/storage";
import { writeAudit } from "@/lib/audit";
import { sendEmail, emailLayout } from "@/lib/email";
import { env } from "@/lib/env";
import { formatDate } from "@/lib/utils";

export type ServiceResult<T extends object = {}> =
  | ({ ok: true } & T)
  | { ok: false; error: string };

function fyLabel(now = new Date()) {
  const startYear = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
  return `${startYear}-${String((startYear + 1) % 100).padStart(2, "0")}`;
}

function addMonths(date: Date, months: number) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

export async function submitProof(input: {
  reference: string;
  utr: string;
  file: File;
}): Promise<ServiceResult<{ applicationId: string }>> {
  const payment = await db.payment.findUnique({
    where: { reference: input.reference },
    include: { application: { include: { program: true } } },
  });
  if (!payment) return { ok: false, error: "PAYMENT_NOT_FOUND" };
  if (payment.status === "VERIFIED") return { ok: true, applicationId: payment.applicationId };
  if (!["PENDING_PAYMENT", "PROOF_SUBMITTED", "REJECTED"].includes(payment.status)) {
    return { ok: false, error: "PAYMENT_CLOSED" };
  }

  const saved = await saveUploadedFile({ file: input.file, purpose: "PAYMENT_PROOF" });
  if (!saved.ok) {
    return { ok: false, error: saved.error === "FILE_TOO_LARGE" ? "File is larger than 10 MB" : "Upload a JPG, PNG, WEBP or PDF file" };
  }

  try {
    await db.$transaction(async (tx) => {
      const current = await tx.payment.findUniqueOrThrow({ where: { id: payment.id } });
      if (current.status === "VERIFIED") return;
      await tx.payment.update({
        where: { id: payment.id },
        data: {
          status: "PROOF_SUBMITTED",
          utrNumber: input.utr,
          proofFileId: saved.asset.id,
          submittedAt: new Date(),
          rejectionReason: null,
        },
      });
      if (canTransitionApplication(payment.application.status, "PROOF_SUBMITTED")) {
        await tx.application.update({
          where: { id: payment.applicationId },
          data: { status: "PROOF_SUBMITTED" },
        });
      }
    });
  } catch (error: unknown) {
    const code = (error as { code?: string }).code;
    if (code === "P2002") return { ok: false, error: "This UTR has already been used. Check the number and try again." };
    throw error;
  }

  await writeAudit({
    action: "payment.proof_submitted",
    entityType: "Payment",
    entityId: payment.id,
    after: { utr: input.utr },
  });

  const staff = await db.user.findMany({
    where: { role: { in: ["OWNER", "COUNSELLOR"] }, isActive: true },
    select: { email: true },
  });
  await Promise.all(
    staff.map((s) =>
      sendEmail({
        to: s.email,
        template: "staff-proof-received",
        subject: `Payment proof to verify · ${payment.reference}`,
        html: emailLayout({
          title: "New payment proof",
          body: `<p><strong>${payment.application.fullName}</strong> submitted a payment proof.</p>
            <p>Reference: <strong>${payment.reference}</strong><br/>UTR: <strong>${input.utr}</strong><br/>Amount: ₹${(payment.amountPaise / 100).toLocaleString("en-IN")}</p>
            <p>Verify it in the admin payment queue.</p>`,
          cta: { label: "Open verification queue", url: `${env.appUrl}/en/admin/payments` },
        }),
      }),
    ),
  );

  return { ok: true, applicationId: payment.applicationId };
}

export async function verifyPayment(input: {
  paymentId: string;
  actorId: string;
  actorRole: string;
  ip?: string | null;
  userAgent?: string | null;
}): Promise<ServiceResult<{ enrollmentId: string; alreadyVerified?: boolean; waitlisted?: boolean }>> {
  const settings = await getAppSettings();
  let resetToken: string | null = null;
  let studentEmail = "";
  let studentName = "";
  let isNewUser = false;
  let waitlisted = false;

  try {
    const result = await db.$transaction(async (tx) => {
      const payment = await tx.payment.findUnique({
        where: { id: input.paymentId },
        include: {
          application: { include: { program: true, batch: true, user: true } },
        },
      });
      if (!payment) throw new ServiceError("PAYMENT_NOT_FOUND");
      if (payment.status === "VERIFIED") {
        const existing = await tx.enrollment.findUnique({ where: { applicationId: payment.applicationId } });
        return { enrollmentId: existing?.id ?? "", alreadyVerified: true };
      }
      if (!canTransitionPayment(payment.status, "VERIFIED")) throw new ServiceError("INVALID_STATE");

      const app = payment.application;

      let user = app.user ?? (await tx.user.findUnique({ where: { email: app.email } }));
      if (!user) {
        const tempPassword = generateTempPassword();
        user = await tx.user.create({
          data: {
            email: app.email,
            name: app.fullName,
            phone: app.phone,
            city: app.city,
            role: "STUDENT",
            locale: "en",
            passwordHash: await hashPassword(tempPassword),
            emailVerifiedAt: new Date(),
          },
        });
        isNewUser = true;
        resetToken = randomBytes(32).toString("base64url");
        await tx.passwordResetToken.create({
          data: {
            tokenHash: createHash("sha256").update(resetToken).digest("hex"),
            userId: user.id,
            expiresAt: addMonths(new Date(), 1),
          },
        });
      } else if (user.role === "STUDENT" && !user.passwordHash) {
        await tx.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(generateTempPassword()) } });
      }

      const supportExpiresAt = addMonths(new Date(), app.program.supportMonths);
      const enrollment = await tx.enrollment.create({
        data: {
          programId: app.programId,
          userId: user.id,
          applicationId: app.id,
          batchId: app.batchId,
          status: "ACTIVE",
          supportExpiresAt,
          activatedAt: new Date(),
        },
      });

      if (app.batchId) {
        const rows = await tx.$queryRaw<{ id: string }[]>`
          UPDATE "Batch"
          SET "seatsBooked" = "seatsBooked" + 1
          WHERE id = ${app.batchId}
            AND status IN ('OPEN', 'PLANNED', 'RUNNING')
            AND "seatsBooked" < capacity
          RETURNING id`;
        waitlisted = rows.length === 0;
        await tx.batchEnrollment.create({
          data: {
            batchId: app.batchId,
            enrollmentId: enrollment.id,
            seatStatus: waitlisted ? "WAITLIST" : "ACTIVE",
          },
        });
        await tx.$executeRaw`
          UPDATE "Batch" SET status = 'FULL'
          WHERE id = ${app.batchId} AND "seatsBooked" >= capacity AND status IN ('OPEN', 'PLANNED')`;
      }

      const gst = splitGstInclusive(payment.amountPaise, settings.gstRate, true);
      const seqRows = await tx.$queryRaw<{ nextval: bigint }[]>`SELECT nextval('receipt_seq') AS nextval`;
      const seq = Number(seqRows[0]?.nextval ?? 1);
      await tx.receipt.create({
        data: {
          number: `NXS/INV/${fyLabel()}/${String(seq).padStart(4, "0")}`,
          paymentId: payment.id,
          enrollmentId: enrollment.id,
          taxablePaise: gst.taxablePaise,
          cgstPaise: gst.cgstPaise,
          sgstPaise: gst.sgstPaise,
          igstPaise: gst.igstPaise,
          totalPaise: gst.totalPaise,
          placeOfSupply: "29",
        },
      });

      await tx.payment.update({
        where: { id: payment.id },
        data: { status: "VERIFIED", verifiedById: input.actorId, verifiedAt: new Date() },
      });
      await tx.application.update({
        where: { id: app.id },
        data: { status: "ACTIVE", userId: user.id },
      });
      await tx.auditLog.create({
        data: {
          actorId: input.actorId,
          actorRole: input.actorRole,
          action: "payment.verified",
          entityType: "Payment",
          entityId: payment.id,
          before: { status: payment.status },
          after: { status: "VERIFIED", enrollmentId: enrollment.id, waitlisted },
          ip: input.ip ?? undefined,
          userAgent: input.userAgent ?? undefined,
        },
      });

      studentEmail = app.email;
      studentName = app.fullName;
      return { enrollmentId: enrollment.id };
    });

    if (!result.alreadyVerified) {
      const url = resetToken
        ? `${env.appUrl}/en/reset-password/${resetToken}`
        : `${env.appUrl}/en/login`;
      await sendEmail({
        to: studentEmail,
        template: "welcome-student",
        dedupeKey: `welcome:${result.enrollmentId}`,
        subject: "You're enrolled — welcome to Nexora Academy",
        html: emailLayout({
          title: `Welcome, ${studentName.split(" ")[0]}!`,
          body: `<p>Your payment is verified and your seat is confirmed${waitlisted ? " (waitlist — the counsellor will call you about the next batch)" : ""}.</p>
            <p><strong>What happens next</strong></p>
            <ul>
              <li>Log in to your student portal and start Lesson 1 today.</li>
              <li>Your batch coordinator will add you to the batch WhatsApp group.</li>
              <li>Support is included for 12 months from today.</li>
            </ul>
            ${resetToken ? "<p>Set your password using the button below. The link is valid for 1 month.</p>" : "<p>Sign in with the password you created while applying.</p>"}`,
          cta: { label: resetToken ? "Set my password" : "Open my portal", url },
        }),
      });
    }

    return { ok: true, enrollmentId: result.enrollmentId, alreadyVerified: result.alreadyVerified, waitlisted };
  } catch (error) {
    if (error instanceof ServiceError) return { ok: false, error: error.code };
    throw error;
  }
}

export async function resendWelcome(input: {
  paymentId: string;
  actorId: string;
  actorRole: string;
}): Promise<ServiceResult> {
  const payment = await db.payment.findUnique({
    where: { id: input.paymentId },
    include: { application: { include: { program: true } } },
  });
  if (!payment) return { ok: false, error: "PAYMENT_NOT_FOUND" };
  if (payment.status !== "VERIFIED") return { ok: false, error: "INVALID_STATE" };

  const user = await db.user.findUnique({ where: { email: payment.application.email } });
  if (!user) return { ok: false, error: "USER_NOT_FOUND" };

  const token = randomBytes(32).toString("base64url");
  await db.passwordResetToken.create({
    data: {
      tokenHash: createHash("sha256").update(token).digest("hex"),
      userId: user.id,
      expiresAt: addMonths(new Date(), 1),
    },
  });
  const url = `${env.appUrl}/en/reset-password/${token}`;

  await sendEmail({
    to: user.email,
    template: "welcome-student",
    subject: "You're enrolled — set your password",
    html: emailLayout({
      title: `Welcome, ${payment.application.fullName.split(" ")[0]}!`,
      body: `<p>Your payment is verified and your seat is confirmed.</p>
        <p><strong>What happens next</strong></p>
        <ul>
          <li>Set your password using the button below. The link is valid for 1 month.</li>
          <li>Log in to your student portal and start Lesson 1 today.</li>
          <li>Support is included for 12 months from activation.</li>
        </ul>`,
      cta: { label: "Set my password", url },
    }),
  });
  await writeAudit({
    actorId: input.actorId,
    actorRole: input.actorRole,
    action: "payment.welcome_resent",
    entityType: "Payment",
    entityId: payment.id,
    after: { to: user.email },
  });
  return { ok: true };
}

export async function rejectPayment(input: {
  paymentId: string;
  reason: string;
  actorId: string;
  actorRole: string;
}): Promise<ServiceResult> {
  const payment = await db.payment.findUnique({
    where: { id: input.paymentId },
    include: { application: true },
  });
  if (!payment) return { ok: false, error: "PAYMENT_NOT_FOUND" };
  if (!canTransitionPayment(payment.status, "REJECTED")) return { ok: false, error: "INVALID_STATE" };

  await db.$transaction([
    db.payment.update({
      where: { id: payment.id },
      data: { status: "REJECTED", rejectionReason: input.reason },
    }),
    db.application.update({ where: { id: payment.applicationId }, data: { status: "REJECTED" } }),
  ]);
  await writeAudit({
    actorId: input.actorId,
    actorRole: input.actorRole,
    action: "payment.rejected",
    entityType: "Payment",
    entityId: payment.id,
    before: { status: payment.status },
    after: { status: "REJECTED", reason: input.reason },
  });
  await sendEmail({
    to: payment.application.email,
    template: "payment-rejected",
    subject: `Action needed: payment proof for ${payment.reference}`,
    html: emailLayout({
      title: "We could not verify your payment",
      body: `<p>Hi ${payment.application.fullName.split(" ")[0]},</p>
        <p>Reason: <strong>${input.reason}</strong></p>
        <p>You can correct the UTR or upload a clearer screenshot from the same payment page.</p>`,
      cta: { label: "Fix payment details", url: `${env.appUrl}/en/pay/${payment.reference}` },
    }),
  });
  return { ok: true };
}

export async function refundPayment(input: {
  paymentId: string;
  reason: string;
  actorId: string;
  actorRole: string;
}): Promise<ServiceResult> {
  const payment = await db.payment.findUnique({
    where: { id: input.paymentId },
    include: { application: { include: { enrollment: { include: { batchEnrollments: true } } } } },
  });
  if (!payment) return { ok: false, error: "PAYMENT_NOT_FOUND" };
  if (!canTransitionPayment(payment.status, "REFUNDED")) return { ok: false, error: "INVALID_STATE" };

  await db.$transaction(async (tx) => {
    await tx.payment.update({
      where: { id: payment.id },
      data: { status: "REFUNDED", rejectionReason: input.reason },
    });
    await tx.application.update({ where: { id: payment.applicationId }, data: { status: "REFUNDED" } });
    const enrollment = payment.application.enrollment;
    if (enrollment) {
      await tx.enrollment.update({ where: { id: enrollment.id }, data: { status: "REFUNDED" } });
      for (const be of enrollment.batchEnrollments) {
        if (be.seatStatus === "ACTIVE") {
          await tx.$executeRaw`
            UPDATE "Batch" SET "seatsBooked" = GREATEST("seatsBooked" - 1, 0), status = 'OPEN'
            WHERE id = ${be.batchId} AND status = 'FULL'`;
        }
        await tx.batchEnrollment.update({ where: { id: be.id }, data: { seatStatus: "DROPPED" } });
      }
    }
  });
  await writeAudit({
    actorId: input.actorId,
    actorRole: input.actorRole,
    action: "payment.refunded",
    entityType: "Payment",
    entityId: payment.id,
    after: { status: "REFUNDED", reason: input.reason },
  });
  return { ok: true };
}

class ServiceError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

export { fyLabel, addMonths };
