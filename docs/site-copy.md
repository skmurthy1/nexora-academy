# Site copy — published strings (EN) and Kannada status

Source of truth: `src/messages/en.ts` and `src/messages/kn.ts` (UI + marketing), `src/content/blog.ts` (posts), `src/content/legal.ts` (legal), `src/content/curriculum.ts` (curriculum display names). This document records what is published as of 4 December 2026 so the owner can review wording without reading TypeScript. **Edit the source files, not this document, then re-verify the pages.**

---

## Global

| Key | Copy |
|---|---|
| Meta title (home, absolute) | Nexora Academy — Build real software without writing code |
| Meta description (home) | A 10-lesson, hands-on program in Bangalore that teaches non-coders to build websites, mobile apps and full-stack products with AI. ₹5,000 once, 12 months of support, no hidden fees. |
| Brand | Nexora Academy · a Nexora Softwares program · Bengaluru, India · "AI-first software training" |
| Title template | `%s · Nexora Academy` |
| Nav | Home · Curriculum · Batches · Pricing · About · FAQ · Contact · Blog · Log in · Apply now |
| Footer | Built and run by Nexora Softwares · v1.0 |

SEO titles per page: Home (absolute meta title), Curriculum "What you will learn, lesson by lesson", Pricing "One fee. One invoice. One year of support.", About "A software company that got tired of watching this.", FAQ "Everything you might be afraid to ask", Contact "Talk to a human, not a chatbot.", Batches "Batches", Blog "Blog". `/pay/[reference]` and portal/admin pages are `noindex`.

---

## Home (`/en`)

**Eyebrow:** Bengaluru · AI-first software training
**H1:** Build real software *without writing code.*
**Subtitle:** A 10-lesson, hands-on program that teaches you to build websites, mobile apps and full-stack products with Ai Agents — an AI coding partner. ₹5,000 once. 12 months of support. Nothing hidden.
**CTAs:** Join the next batch / See the curriculum
**Trust line:** One fee. Printed invoice. No upsell at the end.

Stats strip: 10 hands-on lessons · 150-seat lab in Bengaluru · 12 months of support · ₹5,000 one-time fee.

**Problem section**
- Title: You have seen the ads. ₹99 today, ₹1,50,000 at the last slide.
- Body: Coaching is sold like a lottery ticket: a free webinar that becomes a sales pitch, a course whose price triples in the final ten minutes, and a "placement guarantee" buried under forty conditions. Students take loans for skills they could learn for a fraction of the cost.
- Bullets: Free webinar that is actually a two-hour sales pitch · Price that triples at the end of the demo class · Recorded videos from 2021, with nobody to ask · Placement "guarantees" with forty conditions
- Counter: We built the opposite of that.

**Outcomes** — title "Real projects, not slide decks."
Business websites · Web apps with a database · Mobile apps · Full-stack products · Marketing automation · Client-ready portfolio. (Each has one-sentence detail in `en.ts` under `home.outcomes.items`.)

**Curriculum teaser** — title "Four stages. Ten lessons. One outcome: you ship."
Stages: 01 The loop (Lesson 1) · 02 Control (Lessons 2–3) · 03 Leverage (Lessons 4–6) · 04 Scale (Lessons 7–10).

**Facility** — title "A 150-seat lab in Bengaluru, not a Zoom link."
Body: Offline batches run in our own 10,000 sq ft facility: laptops, high-speed internet, six-hour UPS backup, our servers and VPS for deployment practice, and space to sit with a trainer until it works. Online students get the same lessons live.
Items: 150 seats across 10,000 sq ft · Laptops provided at the centre · High-speed internet + own servers · 6-hour UPS backup · Real deployment on our VPS · Washrooms, water and workspace.

**Pricing block**
- Title: ₹5,000. Once. Everything.
- Subtitle: The fee covers the full program, the portal, lab access and twelve months of support. It is the same for students, freelancers and business owners.
- Price line: ₹5,000 · one-time · GST invoice included
- Inclusions: All 10 lessons — offline or online · Portal access to every lesson and exercise · Laptop and lab access during sessions · 12 months of support on WhatsApp + portal · Kannada and English instruction · Verifiable completion certificate
- Safeguard: 7-day refund if you have not attended a batch.

**Promises** — "The boring things done honestly."
One price · No pressure · A real refund · A real trainer.

**Final CTA** — "Start with the next batch." Body: Attend a free 90-minute workshop at the lab, or apply directly. The first two lessons are the same for everyone. CTAs: Apply now / Book a lab visit.

---

## Curriculum (`/en/curriculum`)

- Title: What you will learn, lesson by lesson
- Subtitle: Ten lessons built around one operating routine. You do not memorise syntax; you learn to direct an AI, control its permissions, verify its work and deploy the result.
- Outcomes list and two tracks (Builder / Marketer) are in `en.ts` under `curriculumPage`; display names for the 10 lessons and 4 stages live in `src/content/curriculum.ts` (EN + KN).
- Note: "Lesson pages are inside the student portal and unlock after enrollment. The syllabus below is the complete structure."

See `docs/curriculum-map.md` for the full lesson→outcome map.

---

## Pricing (`/en/pricing`)

- Title: One fee. One invoice. One year of support.
- Subtitle: We publish the price because hiding it is how the industry sells. ₹5,000 covers the full program for every learner.

**Fee FAQs (verbatim)**
1. *Is there any fee after ₹5,000?* — No. The full program, portal, lab access, certificate and 12 months of support are included. We do not charge for "advanced modules", placements or certificates.
2. *How do I pay?* — After you apply, you receive a payment reference and a UPI QR code. Pay from any UPI app, submit the UTR and a screenshot, and a counsellor verifies it — usually within one working day.
3. *Do you offer instalments?* — Not at launch. ₹5,000 is already a fraction of typical bootcamp pricing, and we would rather keep the fee simple than sell you a loan.
4. *Is the fee refundable?* — Yes — full refund within 7 days of payment if you have not attended a batch. After your batch starts, the seat and trainer time are committed, so the fee is non-refundable.
5. *Will I get a GST invoice?* — Yes. A GST invoice with our GSTIN is issued when your payment is verified.

CTA: Read the refund policy.

---

## About (`/en/about`)

- Title: A software company that got tired of watching this.
- Body 1: Nexora Softwares builds software in Bengaluru. We use AI agents every day to ship client work — and we watched the training market turn that skill into a ₹1.5-lakh sales funnel with placement promises nobody can keep.
- Body 2: So we built the course we would want a friend to take: one clear price, a real trainer, a lab you can sit in, official-style lesson notes in English and Kannada, and support that lasts a year.
- Body 3: The program is not a shortcut to a salary. It is a skill: you will learn to direct AI, control what it changes, and verify the result. That skill is already how our team works.
- Values: Transparency · Practicality · Respect · Local support.
- Facility + stats: 10,000 sq ft · 150 seats · 6 hrs UPS · 12 months support. CTA: Visit the lab.

---

## FAQ (`/en/faq`) — full list, verbatim

1. **Do I need coding experience?** No. The program is designed for zero coding background. If you can write a clear WhatsApp message, you can direct the AI and follow the lessons. Comfort with Excel or Canva helps.
2. **Is ₹5,000 really the full fee?** Yes. One payment covers all ten lessons, portal access, lab access for offline batches, the certificate and twelve months of support. No unlock fees and no commission on your earnings.
3. **What is Ai Agents?** Ai Agents is an AI coding agent. You describe the outcome, it writes and runs the code, and you approve each change. We teach you how to instruct it, control it and verify what it produced.
4. **Can I really build apps without coding?** You will build real websites and web apps — pages, logins, databases, dashboards and deployment. You direct the AI and check the result. You will not type code by hand, but you will learn the judgement that makes AI output reliable.
5. **Offline or online?** Both. Offline batches run at our 150-seat lab in Bengaluru with laptops, internet and UPS backup. Online students get the same live lessons and the portal.
6. **Is Kannada support available?** Yes. Lessons and doubt sessions are available in Kannada and English, and written material is in both languages.
7. **Will this get me a job or income?** We teach skills, help you build a portfolio and show how freelancers and small businesses earn with them. We do not promise a job or a fixed income — anyone who does is selling you something else.
8. **What if I miss a class?** You keep portal access, so you can catch up. You can also repeat the same batch once within your twelve months at no extra cost.
9. **What is the refund policy?** Full refund within 7 days of payment if you have not attended a batch. After your batch starts, fees are non-refundable because seats and trainer time are reserved.
10. **Is the certificate recognised?** It is a Nexora Academy completion certificate with an online verification page that employers can check instantly. It certifies completion of this program — not a government qualification.
11. **What do I need to bring?** For offline batches, nothing: laptops are provided. If you prefer your own laptop, bring it — we will help you set it up.
12. **Can business owners attend?** Yes. Many of our first applicants want to build their own billing, inventory or website instead of paying an agency. The Builder track fits that.

Subtitle: "If your question is not here, WhatsApp us. A human answers."

---

## Contact (`/en/contact`)

- Title: Talk to a human, not a chatbot.
- Subtitle: Ask about the next batch, the syllabus, the lab, or whether this is right for you. We answer within one working day.
- Form: name, email, mobile, city, interest (builder/marketer), question.
- Success: "Thanks — we have your question." / "A counsellor will reply within one working day. For anything urgent, WhatsApp us."
- Details: Lab — Nexora Softwares, Bengaluru, Karnataka · Hours — Mon–Sat, 10:00–19:00 IST · WhatsApp · Call.
- Visit block: "Visit before you pay" — You are welcome to visit the lab, see the seats, meet a trainer and sit in on part of a session. No booking fee, no pressure.

---

## Apply and pay (portal-adjacent)

- Apply title: "Apply for the next batch". Subtitle states: three details, one page; after submission you get a payment reference and UPI QR; seat confirmed when a counsellor verifies the payment (usually within one working day).
- Payment page (`/pay/<reference>`, noindex): shows amount ₹5,000 (from settings), UPI deep link + QR, UTR field, proof upload (JPG/PNG/WEBP/PDF ≤ 10 MB), and the note that verification takes one working day. Rejection reason displayed with a resubmit path.
- Auth: shared login for students and staff; "Forgot password?"; reset links are single-use, 1-month validity for welcome links.

## Student portal strings (EN)

Dashboard: "Welcome back, {name}" · "10 of 10 lessons complete" · stats "Your progress", "Support until", "Your batch" · completion state "You finished the program. Well done." · "Payment receipt" card with "Download receipt (PDF)".
Certificate page: "All lessons are complete. Issue your certificate now." → issued state shows "Certificate ID", "Issued", "Verify at <url>", "Download certificate (PDF)".
Profile: name, phone, city, password change with confirm field.

## Admin strings (EN)

Payments: "0 to verify", sections "Needs attention", "Applications", "Verified" (each verified row links its receipt number or offers "Generate receipt"). Finance: "Collections", "Total collected", "Taxable value", "GST collected", "Refunded", "Export CSV". Staff: owner-only, "Add staff", role select owner/counsellor/trainer/finance, "Reset password…". Audit: "Latest N entries · every staff mutation is recorded", filter by action/entity.

---

## Legal (`/en/legal/privacy`, `/terms`, `/refund`)

Last updated: **3 December 2026** (all three).

- **Privacy** — intro: We collect only what we need to run the academy: your contact details, application and payment proof, and lesson progress. Sections: what we collect; why; who can see it; retention (learning +3 years, payments 8 years per tax law, unconverted leads ≤ 24 months); your choices (30-day response; withdraw marketing consent anytime). Full text in `src/content/legal.ts`.
- **Terms** — intro: By applying you agree to these terms. The fee is ₹5,000 one-time and includes the program and twelve months of support. Sections: the program; fees and payment (seat confirmed only after verification; no instalments at launch); conduct (no resale/sharing of material); what we do not promise (no job/salary/income guarantee; certificate is not a government qualification); liability (capped at fee paid); changes + Bengaluru jurisdiction.
- **Refund** — intro: Full refund within 7 days of payment if you have not attended a batch. Sections: full refund window (paid but not attended, within 7 days; refund to same account in ~7 working days; invoice cancelled with credit note); after batch starts (non-refundable; may repeat the batch once within 12 months); if we cancel (full refund if no alternative within 30 days); how to request (contact page/WhatsApp with reference; written eligibility confirmation).

Owner must approve final refund wording before launch (recorded as an open item in the build plan).

---

## Blog (`/en/blog`, 6 posts)

1. `why-we-charge-5000` — Why our AI coding course costs ₹5,000, not ₹1,50,000 (Pricing)
2. `first-website-with-ai` — Your first website with an AI coding agent, step by step (Tutorial)
3. `ai-coding-course-bangalore` — Choosing an AI coding course in Bangalore: eight things to check (Guide)
4. `ai-for-digital-marketers` — Five marketing tasks you can automate with AI this month (Marketers)
5. `no-code-ai-real-apps` — No-code AI tools vs. real AI-built apps (Comparison)
6. `first-freelance-client` — How to get your first freelance client with a portfolio you built (Freelance)

Index description: "Notes on AI-assisted software, prices, and building a practice in Bengaluru."

---

## Kannada (ಕನ್ನಡ) status

- UI and marketing strings: fully translated in `src/messages/kn.ts`, 1:1 with `en.ts` keys (type-enforced — the file fails typecheck if a key is missing).
- Marketing routes mirror at `/kn/...`; hreflang alternates are emitted per page.
- Blog posts and legal documents are **English only** at launch (legal text must not be machine-translated).
- Lesson content: `content/lessons/kn/` is not populated yet. The portal renders English lesson content for Kannada learners with a visible "ಕನ್ನಡ ಭಾಷಾಂತರ ಪ್ರಗತಿಯಲ್ಲಿದೆ" (translation in progress) banner; lesson *titles* in the portal fall back to English until a Kannada translation row exists.
- Display names for the 4 stages and 10 lessons *are* in Kannada in `src/content/curriculum.ts` (marketing curriculum page shows them).
- Review policy: a Kannada speaker must review pricing, refund and FAQ copy before paid traffic starts.

---

## Copy rules (apply to every edit)

1. Never promise a job, salary, placement or income. Number 7 of the FAQ and the terms page state the position; keep them consistent.
2. Price is always "₹5,000" with "one-time" and "GST invoice included" within the same block.
3. Refund is always "7-day refund if you have not attended a batch" — never "100% money-back guarantee".
4. "150 seats" refers to the lab; batch capacity is 30 (offline) / 40 (online). Do not mix the two.
5. Kannada and English must say the same thing; do not add claims in one language only.
