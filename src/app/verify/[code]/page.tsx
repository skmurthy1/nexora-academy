import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function VerifyCertificatePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const certificate = await db.certificate.findUnique({
    where: { verificationCode: code },
    include: {
      enrollment: {
        include: { user: true, program: true },
      },
    },
  });

  if (certificate) {
    await db.certificate
      .update({ where: { id: certificate.id }, data: { verifyCount: { increment: 1 } } })
      .catch(() => undefined);
  }

  const revoked = Boolean(certificate?.revokedAt);

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-4 py-12 font-sans">
      <div className="w-full max-w-xl">
        <div className="mb-6 text-center">
          <Link href="/en" className="text-sm font-semibold tracking-[0.2em] text-ink-soft uppercase hover:text-ink">
            Nexora Academy
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink">Certificate verification</h1>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
          {certificate ? (
            <>
              <div
                className={`px-6 py-5 text-[#fff] ${revoked ? "bg-danger-600" : "bg-success-600"}`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  {revoked ? "Revoked" : "Valid certificate"}
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {revoked ? "This certificate has been revoked" : "This certificate is genuine"}
                </p>
              </div>
              <dl className="space-y-4 px-6 py-6 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink-soft">Awarded to</dt>
                  <dd className="mt-0.5 text-base font-semibold text-ink">{certificate.enrollment.user.name}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink-soft">Programme</dt>
                  <dd className="mt-0.5 text-ink">{certificate.enrollment.program.titleEn}</dd>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink-soft">Certificate ID</dt>
                    <dd className="mt-0.5 font-mono text-ink">{certificate.serial}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink-soft">Issued on</dt>
                    <dd className="mt-0.5 text-ink">{formatDate(certificate.issuedAt, "en")}</dd>
                  </div>
                </div>
                {revoked && certificate.revokedAt ? (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink-soft">Revoked on</dt>
                    <dd className="mt-0.5 text-danger-600">{formatDate(certificate.revokedAt, "en")}</dd>
                  </div>
                ) : null}
              </dl>
            </>
          ) : (
            <>
              <div className="bg-danger-600 px-6 py-5 text-[#fff]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Not found</p>
                <p className="mt-1 text-lg font-semibold">No certificate matches this code</p>
              </div>
              <p className="px-6 py-6 text-sm text-ink-soft">
                Check the code printed on the certificate, or contact{" "}
                <a className="text-brand-700 underline underline-offset-2" href="https://nexorasoftwares.com/">
                  Nexora Softwares
                </a>{" "}
                if you believe this is an error.
              </p>
            </>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-ink-soft">
          Issued by Nexora Softwares, Bengaluru ·{" "}
          <Link href="/en" className="underline underline-offset-2">
            nexora academy
          </Link>
        </p>
      </div>
    </main>
  );
}
