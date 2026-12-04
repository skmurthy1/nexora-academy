# Go-to-market playbook — Nexora Academy

Owner: Nexora Softwares, Bengaluru · Product: AI Software Builder (Ai Agents), ₹5,000 one-time, 12 months support
Status: v1, written 4 December 2026. Numbers marked *(assumption)* must be validated in the first two weeks.

---

## 1. Positioning

**One line:** *The ₹5,000 AI-coding course with nothing hidden.*

**The enemy is not other institutes — it is the sales funnel.** Every piece of marketing should contrast with the ₹99-webinar → ₹1,50,000-at-the-last-slide pattern:

| The market does | We do |
|---|---|
| Price appears only in a sales call | Price printed on the site, GST invoice included |
| Countdown timers and "limited seats" theatre | Batch capacity stated (30 offline / 40 online), waitlist instead of fake scarcity |
| Placement "guarantee" with 40 conditions | Explicit no-job-promise language, on the FAQ and terms page |
| Recorded 2021 videos, call-centre support | One trainer per batch, WhatsApp + portal support for 12 months |
| Zoom-only "lab" | 150-seat, 10,000 sq ft Bengaluru lab you can visit before paying |

**Proof assets that already exist:**
- The site itself (pricing page, refund policy, batch pages, public certificate verification at `/verify/<code>`).
- The lab: laptops, high-speed internet, 6-hour UPS, own servers and VPS.
- Blog posts that argue the positioning (`/en/blog`): "Why our AI coding course costs ₹5,000, not ₹1,50,000", "Choosing an AI coding course in Bangalore: eight things to check".
- A verification page employers can check — use it in reels and posts ("every certificate has a public URL").

**Message hierarchy (use this order everywhere):**
1. You will build and deploy real software (website → web app with database → mobile-friendly product → full-stack on a VPS).
2. You direct the AI; you control permissions and verify the result — that is the skill.
3. ₹5,000 once. GST invoice. 12 months of support. 7-day refund before your batch starts.
4. No job or income promises — here is exactly what you get instead.

Never write, say, or imply: guaranteed job, guaranteed income, "placement", "100% job assistance", salary figures, or "limited time" offers.

---

## 2. Unit economics

### Revenue per batch
- Offline batch: 30 seats × ₹5,000 = **₹1,50,000**.
- Online batch: 40 seats × ₹5,000 = **₹2,00,000**.
- GST is inclusive: at 18%, the net-of-GST figure is **₹1,27,119** per full offline batch (the site/receipts split this automatically: taxable + CGST 9% + SGST 9%).

### Cost per offline batch (5-week weekend batch) — *(assumption, validate with actuals)*
| Item | Estimate |
|---|---|
| Trainer (2 days/week × 5 weeks + prep) | ₹35,000–45,000 |
| Co-trainer / lab assistant | ₹10,000–15,000 |
| Electricity + internet for 10 weekend days | ₹8,000–12,000 |
| Laptop amortisation (30 laptops, 30 batches) | ₹8,000 |
| Portal/hosting/SMTP | ₹2,000 |
| Materials, certificates, misc | ₹3,000 |
| **Total** | **~₹66,000–85,000** |

Break-even at **14–17 paid seats** per batch. A full batch nets roughly ₹42,000–61,000 excluding marketing.

### CAC target
- Target blended CAC **≤ ₹700 per verified enrollment** (₹21,000 per 30-seat batch).
- Referral bounty ₹500 + ₹500 for the referred student *(decide payout mechanics before launch)* keeps CAC well under target for word-of-mouth.
- Paid ads only after organic funnel is proven; cap spend at 15% of batch revenue during the first two batches.

### Capacity plan (150 seats, 10,000 sq ft)
- 3 concurrent weekend batches ≈ 90 learners; weekday-evening online batches add 40.
- 2 trainers + 1 assistant can run 2 offline batches; hiring the 3rd trainer unlocks full capacity.
- Keep batches at 30. The 150-seat number is a lab fact, never a batch-size claim.

---

## 3. Segments and channels

| Segment | Where they are | Offer angle | Channel |
|---|---|---|---|
| Final-year students (BE/BCom/BBA) | Bengaluru colleges | "Your first paid website before you graduate" | College T&P cells, campus ambassadors (1 free seat per college), Instagram |
| Career switchers (22–32) | LinkedIn, Google | "Direct AI like a manager; ship like a small team" | Google local SEO ("AI coding course Bangalore"), LinkedIn posts from the owner's profile |
| Digital marketers | Instagram, YouTube | Marketer track: content ops, SEO pages, client dashboards | Kannada + English reels, YouTube Shorts of live builds |
| SMB owners (Peenya, Yeshwanthpur, Whitefield, Jayanagar) | Local WhatsApp groups, referrals | "Stop paying ₹40k to an agency for a 5-page site" | Partner with CAs/accountants, one free workshop per industrial association |
| Freelancers | r/bangalore, meetups, Discord | "Add a deployable product to your portfolio in 5 weekends" | Reddit value posts, meetup demos, referral bounty |

### Content pillars (post 3×/week)
1. **Build-in-public** (60–90s reel): one small feature built live with Ai Agents, screen-recorded, captions in English and Kannada.
2. **Anti-scam explainers** (carousel/text): refund policy, how UPI verification works, what "placement assistance" really means.
3. **Student artifacts**: a deployed link, a certificate verification URL, a before/after portfolio.

### Owned properties
- Google Business Profile (category: Computer training school) with lab photos, hours Mon–Sat 10:00–19:00, and the "visit before you pay" CTA.
- WhatsApp Business number (the one in Admin → Settings) with a saved greeting and catalogue link to `/en/pricing`.
- Domain + site on the VPS (env-driven; see ops runbook).

---

## 4. Funnel

```
Awareness (reels, SEO, GBP, college ambassadors)
   ↓
Free 90-minute Saturday workshop at the lab  ← the main conversion event
   ↓
Application (/apply) → payment reference + UPI QR
   ↓
UPI payment → UTR + screenshot → counsellor verifies (≤ 1 working day)
   ↓
Welcome email + password link → portal → first lesson the same day
   ↓
Certificate at 100% → public /verify page → referral ask
```

**Workshop design (90 min):**
- 0–10: what AI coding is and is not (one slide, no pitch).
- 10–70: live build — a working landing page with a contact form, deployed to a URL, on the projector.
- 70–80: how the 10 lessons work; show the portal and a certificate verify page.
- 80–90: fee, refund policy, batch dates. Say the price out loud, once, and stop selling. Q&A at the lab, not a sales desk.

**Lead handling (admin → Leads):**
- Respond within one working day. First reply asks one question about their goal, not for a payment.
- Statuses: NEW → CONTACTED → QUALIFIED → LOST. Set a follow-up date; two follow-ups maximum, then stop. No pressure calls — it contradicts the brand.

**Referral loop:**
- After certificate issuance, the portal/verify page is the ask: "Share your verification link."
- ₹500 cashback to the referrer per verified enrollment; ₹500 off for the referred student. Track via the application's `refCode` field.

---

## 5. SEO and content plan

### Pages already live (EN + KN)
Home, Curriculum, Batches, Pricing, About, FAQ, Contact, Apply, Blog (6 posts), legal (privacy, terms, refund), public certificate verify.

### Target queries
- "AI coding course Bangalore", "AI course for non-coders", "learn AI web development Bangalore"
- "Ai Agents course", "AI coding course Kannada", "website building course Bangalore price"
- Long-tail for posts: "how much does a coding course cost in Bangalore", "AI course without coding"

### On-page rules
- One H1 per page; price and refund line above the fold on pricing.
- Structured data: Course + Offer (₹5,000), FAQPage on /faq and /pricing, LocalBusiness with the lab address.
- Every batch page lists date, mode, seats left, and a real waitlist state.
- Kannada pages at `/kn/...` mirror every marketing page 1:1; do not machine-translate legal text (owner-reviewed copy only).

### The 6 launch posts (already published)
1. Why our AI coding course costs ₹5,000, not ₹1,50,000 *(Pricing)*
2. Your first website with an AI coding agent, step by step *(Tutorial)*
3. Choosing an AI coding course in Bangalore: eight things to check *(Guide)*
4. Five marketing tasks you can automate with AI this month *(Marketers)*
5. No-code AI tools vs. real AI-built apps *(Comparison)*
6. How to get your first freelance client with a portfolio you built *(Freelance)*

Cadence after launch: 2 posts/month, each internally linked to /pricing and the next open batch.

### Review collection
On certificate issuance, ask for a Google review with the exact link. Never script the wording; never offer anything in exchange for a review.

---

## 6. 90-day calendar (from 4 December 2026)

| Week | Focus | Targets |
|---|---|---|
| W1 (Dec 8–14) | Lab photos, GBP verification, WhatsApp Business setup, first batch (BLR-OFF-01) opens on site | 25 leads, 2 lab visits |
| W2 | First Saturday workshop; college T&P outreach (5 colleges) | 30 leads, 10 workshop attendees |
| W3 | Kannada reel series (3 reels); SMB association intro | 35 leads, 5 applications |
| W4 | Batch 1 kickoff (30 seats target); referral mechanic live | 15 enrollments |
| W5–6 (Jan) | Second workshop; LinkedIn owner posts 2×/week; first student artifact post | 40 leads/wk, batch 2 half full |
| W7–8 | Kannada batch (BLR-OFF-KN-02) marketing; SMB evening demo | 20 enrollments batch 2 |
| W9–10 | Online batch (ONL-03) launch; collect first 5 reviews | 20 online enrollments |
| W11–12 | First certificates → verify-page reels; referral push; plan Q2 | 10 referrals, 30 reviews |

Weekly scoreboard (review every Monday): leads, workshop attendees, applications, payments verified, enrollments, refunds, CAC, revenue.

### Launch gates before the first paid ad rupee
- [ ] UPI ID, payee name, GSTIN, legal name, address entered in Admin → Settings.
- [ ] Refund policy approved by the owner (legal review).
- [ ] One end-to-end test payment verified by staff; receipt PDF downloaded.
- [ ] Staff accounts created (counsellor at minimum); owner password rotated off the seed value.
- [ ] Backups running; restore tested once.
- [ ] Google Business Profile live with real photos.

---

## 7. Compliance guardrails (non-negotiable)

1. No job, salary, placement or income guarantees — site, ads, WhatsApp scripts, workshop slides. The FAQ already says why.
2. All prices include GST and the invoice is issued automatically on verification. Never quote a cash price.
3. Refunds: 7-day full refund only if no batch attended; afterwards non-refundable. Staff follow the written policy; exceptions go to the owner in writing.
4. Testimonials only with consent; never edit a quote to add outcomes.
5. Kannada legal and pricing copy is reviewed by a human before publishing.
6. Data: no student lists sold or shared; leads deleted/anonymised within 24 months (privacy policy).

---

## 8. First-week task list (owner)

1. Fill Admin → Settings (UPI, GSTIN, phone, WhatsApp, address).
2. Approve refund wording in `src/content/legal.ts` → `/en/legal/refund`.
3. Book the first Saturday workshop date; add it as a batch/announcement.
4. Photograph the lab (seats, laptops, UPS, signage) for GBP and the site.
5. Create counsellor logins; train them on the payment queue (see ops runbook §6).
6. Rotate the seed owner password and the `AUTH_SECRET` in `.env`.
