export type LegalDoc = {
  slug: "privacy" | "terms" | "refund";
  title: string;
  intro: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
};

const updated = "3 December 2026";

export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy policy",
    intro:
      "We collect only what we need to run the academy: your contact details, application and payment proof, and lesson progress.",
    updated,
    sections: [
      {
        heading: "What we collect",
        body: [
          "Contact details you provide when you enquire or apply: name, email address, mobile number, city and your message.",
          "Application data: chosen track, mode, batch preference and any notes you write.",
          "Payment data: the UTR you submit, the payment proof image or PDF you upload, and the reference we issue. We do not receive or store your bank credentials, UPI PIN or card numbers.",
          "Learning data: which lessons you open and complete, and your attendance for offline batches.",
          "Technical data: IP address and browser user agent, recorded for login sessions and rate limiting.",
        ],
      },
      {
        heading: "Why we collect it",
        body: [
          "To verify your payment, issue a GST invoice and activate your seat.",
          "To operate your student portal, track progress and issue a certificate.",
          "To contact you about your batch, support and — only if you opt in — future programs.",
          "To protect the service against abuse, fraud and unauthorised access.",
        ],
      },
      {
        heading: "Who can see it",
        body: [
          "Our staff (owner, counsellors, trainers, finance) see only what their role requires. Every staff view of payment and student data is logged.",
          "We do not sell your data. We do not share it with advertisers.",
          "Service providers such as our email sender and hosting provider process data only to run the academy.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "Account and learning records: for the duration of your enrollment plus three years, so certificates remain verifiable.",
          "Payment records: as required by Indian tax law (currently eight years).",
          "Leads that do not convert: deleted or anonymised within 24 months.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can ask for a copy of your data, correction of wrong details, or deletion of data we are not legally required to keep.",
          "Write to us using the contact page. We respond within 30 days.",
          "You can withdraw marketing consent at any time without affecting your enrollment.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of service",
    intro:
      "By applying you agree to these terms. The fee is ₹5,000 one-time and includes the program and twelve months of support.",
    updated,
    sections: [
      {
        heading: "The program",
        body: [
          "The program consists of ten lessons delivered offline at our Bengaluru lab or online, plus portal access to written lessons and exercises.",
          "Both tracks (Builder and Marketer) share the same ten lessons; the projects differ.",
          "Batch dates, capacity and venue are published on the batches page and may be rescheduled with at least seven days' notice.",
        ],
      },
      {
        heading: "Fees and payment",
        body: [
          "The fee is ₹5,000 including applicable GST, payable once by UPI using the reference issued after you apply.",
          "Your seat is confirmed only after a counsellor verifies your payment. Applying does not reserve a seat.",
          "We do not charge for certificates, 'advanced modules', placements or support. There are no instalment plans at launch.",
        ],
      },
      {
        heading: "Your conduct",
        body: [
          "Lesson material is licensed to you for personal and professional use. You may use what you learn for client work and commercial projects.",
          "You may not record, resell or redistribute lesson material, or share portal access.",
          "Respect other learners and trainers. Harassment or disruption can end the enrollment without refund.",
        ],
      },
      {
        heading: "What we do not promise",
        body: [
          "We teach a skill and help you build a portfolio. We do not guarantee a job, a salary, freelance income or a specific business result. Anyone promising these is not representing us.",
          "The certificate confirms completion of this program. It is not a government-recognised qualification.",
        ],
      },
      {
        heading: "Liability",
        body: [
          "We are responsible for delivering the program with reasonable care. Our total liability for any claim is limited to the fee you paid.",
          "We are not liable for third-party tools, AI model behaviour, hosting outages or losses from projects you build.",
        ],
      },
      {
        heading: "Changes and governing law",
        body: [
          "We may update these terms; material changes are emailed to enrolled students before they apply.",
          "These terms are governed by the laws of India, with courts in Bengaluru having jurisdiction.",
        ],
      },
    ],
  },
  {
    slug: "refund",
    title: "Refund policy",
    intro: "Full refund within 7 days of payment if you have not attended a batch.",
    updated,
    sections: [
      {
        heading: "Full refund window",
        body: [
          "If you have paid but not attended any part of a batch, you may request a full refund within 7 days of your payment date.",
          "The refund is processed to the same UPI account or bank account used for payment, normally within 7 working days of approval.",
          "The GST invoice issued for the payment is cancelled and a credit note is issued.",
        ],
      },
      {
        heading: "After your batch starts",
        body: [
          "Once your batch starts, the seat, laptop, trainer time and materials are committed to you, so the fee becomes non-refundable.",
          "If you miss classes, you keep portal access and may repeat the same batch once within your twelve months at no extra cost.",
        ],
      },
      {
        heading: "If we cancel",
        body: [
          "If we cancel a batch and cannot offer an alternative within 30 days, you receive a full refund regardless of the 7-day window.",
        ],
      },
      {
        heading: "How to request",
        body: [
          "Use the contact page or WhatsApp with your payment reference and the reason.",
          "We confirm eligibility in writing before processing, so there is no ambiguity about what you will receive.",
        ],
      },
    ],
  },
];
