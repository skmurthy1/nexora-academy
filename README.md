# Nexora Academy

A 10-lesson, hands-on program that teaches you to build real software with Ai Agents — websites, mobile apps and full-stack products — without writing code by hand. **₹5,000 once. 12 months of support. Nothing hidden.**

This repository contains the complete platform behind the program: the bilingual marketing site, the enrollment and UPI payment verification flow, the student portal, and the staff admin console.

**Live site:** https://zuvve.space

---

## Screenshots

### Homepage

![Nexora Academy homepage](docs/screenshots/home.png)

### Curriculum

![Curriculum — ten lessons, lesson by lesson](docs/screenshots/curriculum.png)

### Pricing

![Pricing — one fee, one invoice, one year of support](docs/screenshots/pricing.png)

### Login

![Login — students and staff use the same login](docs/screenshots/login.png)

---

## What it does

**Marketing site (English / Kannada)**
- Program overview, curriculum, batch schedule, pricing, FAQ, blog, contact and legal pages
- Application form with batch seat limits enforced transactionally (no overbooking under concurrency)
- Anti-scam positioning: published price, printed GST invoice, owner-approved refund policy, no income guarantees

**Enrollment & payments**
- Student applies → pays ₹5,000 to the academy UPI ID → submits the 12-digit UTR reference and a payment screenshot
- Staff verify the payment in the admin console; enrollment activates and lesson access unlocks
- Sequential-numbered PDF receipts, generated server-side

**Student portal**
- Lesson content unlocks after verified enrollment, with per-lesson completion tracking
- Profile management, password reset, downloadable completion certificate with a public verification page (`/verify/<code>`)

**Admin console** (roles: `OWNER`, `COUNSELLOR`, `TRAINER`, `FINANCE`, `STUDENT`)
- Payments queue with proof review and activation
- Batches, students, staff and lesson management
- Finance export (CSV), audit log for every staff mutation
- Site settings (UPI ID, GSTIN, WhatsApp number, policies) editable without redeploying

**Security**
- Argon2id password hashing, signed session cookies, login and form rate limiting
- Uploads stored outside `public/`, random file names, MIME-sniffed, served only to authenticated staff with `Content-Disposition: attachment`
- No secrets in the repository — all configuration via environment variables

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4, Lucide icons |
| Language | TypeScript (strict) |
| Database | PostgreSQL 18 via Prisma 6 |
| Auth | Argon2id (`@node-rs/argon2`), HTTP-only session cookies |
| Documents | `pdf-lib` certificates and receipts, `qrcode` for UPI QR |
| Email | Nodemailer (logs to console when SMTP is unset) |
| Tests | Vitest (unit + DB concurrency tests) |
| Deploy | Docker multi-stage build, Docker Compose, Caddy/Traefik TLS |

## Quick start

Requirements: Node.js 22+, npm.

```bash
cp .env.example .env          # then edit values as needed
npm install

npm run db                    # start embedded PostgreSQL 18 on :55432
npm run db:push               # create the schema
npm run seed                  # owner account, program, batches, lessons, settings
npm run dev                   # http://localhost:3000
```

The seed creates the owner account from `OWNER_EMAIL` / `OWNER_PASSWORD` in `.env`, plus three batches, ten lessons and the default site settings.

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run db` / `npm run db:stop` | Start / stop the embedded local PostgreSQL |
| `npm run db:push` | Push the Prisma schema |
| `npm run seed` | Seed owner, program, batches, lessons, settings |
| `npm run build` / `npm start` | Production build / run |
| `npm run test` | Vitest suite (includes a seat-allocation race test) |
| `npm run typecheck` | TypeScript, no emit |
| `npm run lessons:import` | Convert lesson DOCX files to Markdown |

## Production deployment

The repository ships a multi-stage `Dockerfile` and `docker-compose.yml`:

- `db` — PostgreSQL 18 with a healthcheck
- `migrate` / `seed` — one-shot setup jobs (`--profile setup`)
- `app` — Next.js standalone server on port 3000
- `caddy` — optional TLS reverse proxy (`--profile tls`), configured by `Caddyfile`

```bash
docker compose --profile setup run --rm migrate
docker compose --profile setup run --rm seed
docker compose up -d
docker compose --profile tls up -d   # with DOMAIN set in .env
```

The live site runs the same stack on a Linux VM behind a Traefik reverse proxy with Let's Encrypt certificates.

## Project structure

```
src/app/[locale]/        Marketing, auth, portal and admin routes (EN/KN)
src/app/api/             File downloads, finance CSV, cron endpoints
src/components/          Layout, marketing, portal and UI components
src/lib/                 Auth, payments, documents, storage, settings, audit
src/content/ + messages/ Curriculum, blog, legal copy and translations
prisma/                  Schema, migrations and seed
content/lessons/         Lesson Markdown
docs/                    GTM playbook, site copy, ops runbook, curriculum map
tests/                   Vitest unit and database tests
```

## Documentation

- [GTM playbook](docs/gtm-playbook.md) — positioning, pricing, launch checklist
- [Site copy](docs/site-copy.md) — approved copy and tone rules
- [Ops runbook](docs/ops-runbook.md) — day-to-day operations, payment verification, refunds
- [Curriculum map](docs/curriculum-map.md) — lesson-by-lesson outcomes

---

© Nexora Softwares, Bengaluru. All rights reserved. This is a proprietary business application; the source is published for reference and demonstration.
