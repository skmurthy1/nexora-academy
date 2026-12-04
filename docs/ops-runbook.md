# Operations runbook — Nexora Academy

Applies to: local development (Windows, Git Bash) and the first self-hosted VPS deployment.
Last verified: 4 December 2026, with the full flow exercised at `http://localhost:3000` (student + owner).

---

## 1. What runs

| Piece | Local (today) | Production (VPS) |
|---|---|---|
| Next.js app | `npm run dev` on port 3000 | Docker `app` service (standalone build) behind Caddy (TLS) |
| PostgreSQL | Embedded Postgres 18 on port **55432**, data in `.pgdata/`, started by `npm run db` | `db` service (postgres:18-alpine), named volume `pgdata`, nightly dump |
| Uploads | `data/uploads/` (outside `public/`, served only via `/api/files/[id]` with auth) | bind mount `./data/uploads:/data/uploads` |
| Email | Console log when `SMTP_HOST` is empty; every attempt is recorded in the `EmailLog` table | Real SMTP; inspect `EmailLog` rows (status/error) for failures |
| PDFs | Generated on demand by pdf-lib, stored in uploads, linked to `FileAsset` | same |

There is **no payment gateway**: UPI collection + manual verification is the design. There is no cron endpoint yet (`CRON_SECRET` is reserved; backups are scripted, see §8).

---

## 2. Prerequisites

- Node.js 24+ and npm.
- Git Bash on Windows (scripts assume a POSIX shell).
- No external Postgres install needed for local work — `embedded-postgres` ships the binaries.

## 3. First run

```bash
cp .env.example .env          # then edit AUTH_SECRET, OWNER_PASSWORD
npm install
npm run db                    # starts embedded Postgres on 55432; keep this terminal open
# in a second terminal:
npm run db:push               # create/update schema (uses DATABASE_URL)
npm run seed                  # owner user, program, 3 batches, settings, 10 lessons, blog/legal are code
npm run dev                   # http://localhost:3000
```

Default owner from seed: `owner@nexorasoftwares.com` / value of `OWNER_PASSWORD`.
**Change the password before go-live.** Two options: (a) set a strong `OWNER_PASSWORD` in `.env` *before* the first seed of a fresh database (re-running seed will not overwrite an existing password); (b) on an existing install, sign in as owner and use Forgot password → reset link, or a one-off `tsx` script calling `hashPassword` and updating `User.passwordHash`.

`npm run db:stop` stops the embedded database cleanly (or Ctrl+C the `npm run db` terminal).

## 4. Environment variables

| Variable | Required | Notes |
|---|---|---|
| `APP_URL` | yes | Used in emails, certificate QR links, verify URLs. Must be the public origin in production. |
| `DATABASE_URL` | yes | Local default: `postgresql://nexora:nexora@localhost:55432/nexora_academy?schema=public&connection_limit=10` |
| `UPLOAD_DIR` | yes | Local `./data/uploads`. Never inside `public/`. Back it up with the DB. |
| `AUTH_SECRET` | yes | Reserve 64 random chars. Not yet used by the session code (sessions are random 32-byte tokens stored as SHA-256 hashes) but keep it secret and stable. |
| `SMTP_HOST` / `PORT` / `USER` / `PASS` / `FROM` | production | Blank in dev → emails print to the server console and are logged as SENT in `EmailLog`. |
| `OWNER_EMAIL` / `OWNER_PASSWORD` / `OWNER_NAME` | seed only | Used by `npm run seed`; change before the first production seed. |
| `CRON_SECRET` | reserved | No cron endpoint consumes it yet. |

Secrets live only in `.env` (gitignored). Never commit `.env`, never put these values in `NEXT_PUBLIC_*`.

## 5. Everyday admin tasks

Sign in at `/en/login` (same form for staff and students). Owner-only pages are marked.

**Academy settings (Settings)** — UPI ID, payee name, support phone, WhatsApp URL, GSTIN, legal name, address, GST rate (18), fee override (₹5,000). Changes are audited and take effect immediately on `/pay/*`, receipts and emails. Fill these before accepting real payments.

**Batches** — create/edit batches (code, mode, dates, capacity, location, language, status). Statuses: PLANNED, OPEN, FULL, RUNNING, COMPLETED, CANCELLED. Seat counts move only through payment verification/refund; do not edit `seatsBooked` by hand. FULL is set automatically at capacity; over-capacity applicants are placed on WAITLIST automatically during verification.

**Lessons** — list shows EN title and KN badge when a Kannada translation exists; editor writes markdown (tables/code supported). Publishing toggles `isPublished`; the certificate requires **all published** lessons to be complete, so unpublishing an unfinished lesson lowers the bar for everyone.

**Students** — roster with enrollment, batch, progress %, status, last activity.

**Payments** — queue of proofs to verify (open proof in new tab, check UTR, amount, name). Verify → single transaction: activates user (creates the account + temp password if the email is new), enrollment, seat (or waitlist), GST receipt with sequence number, audit entry, welcome email. Reject → reason shown to the student with resubmit path. Refund → from the verified row; releases the seat and marks the enrollment REFUNDED (see §6).

**Finance** — collections totals (taxable/CGST/SGST/refunds), receipt table with PDF download or on-demand generation, CSV export (IST dates, UTF-8 BOM for Excel).

**Staff (owner-only)** — create counsellor/trainer/finance/owner accounts with an initial password, deactivate/reactivate (cannot self-deactivate), reset passwords. All actions audited. Students are never created here; they come from verified applications.

**Audit log** — last 200 mutations, filter by action/entity/id text. Use it when a student disputes something.

## 6. Payment verification SOP (counsellor)

1. Open Admin → Payments. For each proof: open the uploaded image/PDF, compare UTR and amount against the student's UPI screenshot.
2. Name mismatch or partial amount → Reject with a specific reason (the student sees it on `/pay/<ref>` and gets an email).
3. Duplicate UTR → the database blocks reuse; reject as "UTR already used".
4. Verify only when confident. The action is idempotent (double-click safe) but irreversible through the UI — corrections go through Refund + a new application.
5. Target: verify within one working day; the welcome email is sent automatically on verify.
6. After verifying a batch's payment, check Batches for FULL status and tell waitlisted students when the next batch opens.

**Refund SOP (owner/finance):** confirm the 7-day rule (no attendance) → Payments → verified row → Refund… with reason → student and enrollment move to REFUNDED, seat released, audit written. Issue a credit note manually or mark the receipt as cancelled per the refund policy wording.

## 7. Certificates and receipts

- Receipts are issued automatically during verification (sequence `receipt_seq`, number `NXS/INV/<FY>/####`). If a receipt row exists without a PDF, any staff member can generate it from Finance or Payments ("Generate receipt").
- Certificates are student-initiated at 100% completion. Serial `NXS-CERT-YYYYMM-XXXXXX`, public code `NX-XXXX-XXXX-XXXX`, QR points at `${APP_URL}/verify/<code>`.
- The public verify page shows valid/revoked/not-found and increments a counter. There is no UI to revoke yet; revoke by setting `Certificate.revokedAt` in SQL and note it in the audit table manually if needed.
- File access rules: staff or uploader always; students additionally for certificates/receipts linked to their own enrollment. Everything is served as an attachment.

## 8. Backup and restore (local)

Uploads and the database must be backed up together.

**Cold backup (safe, simple):**
```bash
npm run db:stop                     # clean shutdown; or Ctrl+C the db terminal
tar -czf backup-$(date +%F).tar.gz .pgdata data/uploads
npm run db                          # restart
```

**Restore:** stop the db, move current `.pgdata` and `data/uploads` aside, extract the backup, start the db, then `npm run dev` and spot-check a lesson, a receipt download and `/verify/<code>`.

**On the production VPS:** use `pg_dump` inside the Postgres container (`docker compose exec postgres pg_dump -U nexora nexora_academy`) plus a tar of the uploads volume; keep 14 days. The embedded local package only ships `pg_ctl`, so the cold-copy method above is the supported local path.

## 9. Tests

```bash
npm test                          # unit: GST split, state machines, references, secrets (15 tests)
RUN_DB_TESTS=1 npm test           # adds the seat-allocation race test; needs the local DB running
npm run typecheck
npm run build                     # production build; must pass before any deploy
```

The race test creates and deletes its own program/batch (`RACE-*`), capped at 3 seats and 6 parallel claims; it asserts exactly 3 winners, `seatsBooked = 3`, status FULL, and that further claims are refused.

## 10. Testing checklist before taking real payments

Run this full flow once on production with a ₹1 test or a real first enrollment:

1. Apply at `/en/apply` → payment page shows the production UPI ID and amount.
2. Pay, submit UTR + screenshot → counsellor sees it in Payments.
3. Verify → welcome email arrives (check spam), password link works, portal opens.
4. Mark all lessons complete → certificate issues → download PDF → open the QR link on a phone.
5. Finance shows the receipt; CSV downloads; audit shows `payment.verified`, `certificate.issued`, `receipt.pdf_issued`.
6. Try a wrong login 6 times → rate limited; upload a 12 MB file → rejected; upload a `.txt` → rejected.

## 10. Incident notes

- **Email not arriving:** check `EmailLog` rows (status/error). With blank SMTP the console prints the email — expected in dev only.
- **"File missing" (410) on a download:** the `FileAsset` row exists but the file is gone from `UPLOAD_DIR` — restore uploads from the matching backup.
- **Seat count looks wrong:** do not edit by hand; inspect `BatchEnrollment` (ACTIVE/WAITLIST/DROPPED) and reconcile with the batch's `seatsBooked`.
- **Login rate limit hit during testing:** limits are per IP+email in memory — restart the dev server to clear.
- **Kannada lesson shows English:** expected until `LessonTranslation(locale="kn")` rows exist; the banner explains it.
- **Dev server port in use:** `npx next dev -p 3001`; update `APP_URL` if links (emails/QR) matter for the test.

## 11. Docker deployment (VPS)

Files: `Dockerfile` (stages: `deps` → `build` → `runtime`, plus `tools`), `docker-compose.yml`, `Caddyfile`, `.dockerignore`. The runtime image is the Next standalone output, running as uid 1001.

**One-time setup on the VPS:**
```bash
# copy the project to /opt/nexora (git clone if you keep a repo, otherwise rsync/scp)
cd /opt/nexora
cp .env.example .env
# edit .env: APP_URL=https://your.domain, POSTGRES_PASSWORD=<long random>, DOMAIN=your.domain,
# SMTP_*, OWNER_EMAIL/PASSWORD, AUTH_SECRET
mkdir -p data/uploads && sudo chown -R 1001:1001 data/uploads   # app runs as uid 1001
docker compose up -d db
docker compose run --rm migrate        # prisma db push against the db service
docker compose run --rm seed           # owner, program, batches, settings, lessons
docker compose up -d                   # app on ${APP_PORT:-3000}
```

**TLS:** set `DOMAIN`, then `docker compose --profile tls up -d`. Caddy obtains certificates automatically and proxies to `app:3000`. Point the domain's A record at the VPS first.

**Updates:** `git pull && docker compose build app && docker compose run --rm migrate && docker compose up -d app`.

**Notes**
- Compose overrides `DATABASE_URL` and `UPLOAD_DIR`; `.env` values for those apply to local dev only.
- `tools`-based services (`migrate`, `seed`) are profile-gated so `docker compose up` never reseeds.
- Never map Postgres to a public port; the compose file does not publish 5432.
- Backups on the VPS: `docker compose exec -T db pg_dump -U nexora nexora_academy | gzip > backups/db-$(date +%F).sql.gz` plus `tar -czf backups/uploads-$(date +%F).tar.gz -C data uploads`; cron nightly, keep 14 days, copy off-box.
- Re-running `seed` **overwrites the English lesson text** with `content/lessons/en/*.md` and republishes those lessons; it does not change Admin settings or the owner password. Make lesson edits in the markdown files (or stop reseeding after go-live).
