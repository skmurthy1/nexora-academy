export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  minutes: number;
  tag: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "why-we-charge-5000",
    title: "Why our AI coding course costs ₹5,000, not ₹1,50,000",
    description:
      "The Indian training market taught people to fear the price. Here is the arithmetic behind one honest fee, and what it actually covers.",
    date: "2026-11-28",
    minutes: 5,
    tag: "Pricing",
    body: [
      "Most software training in India is sold the same way a time-share is sold. A free or ₹99 webinar runs for two hours. The first ninety minutes are genuinely useful. Then the price appears, the 'limited seats' timer starts, and by the last slide a course that was advertised at ₹9,999 costs ₹1,50,000 with a loan attached.",
      "The technique works because the buyer cannot check the arithmetic. What does a batch actually cost to run? What is the trainer paid? What does the marketing funnel cost? Nobody shows you, so the price can float wherever the sales script wants it.",
      "We run this training inside a software company. Our costs are concrete: trainer days, electricity in a 10,000 sq ft lab, laptop depreciation, portal hosting. At a batch size of 30, ₹5,000 per student covers all of it with room for support that lasts a year. That is the whole calculation.",
      "There is a second reason for the price. A ₹5,000 course is affordable on a student's savings, which means we do not need loan partners, aggressive follow-ups or fake scarcity. When a course is affordable, selling it does not require pressure. The product has to be good enough that people recommend it.",
      "What you get for the fee: all ten lessons, offline or online, the student portal, lab access, a GST invoice, and twelve months of support. What you do not get: unlock fees, 'advanced modules', placement charges, or a commission on what you earn later.",
      "If a course needs a countdown timer to sell, the timer is the product. Ours does not have one.",
    ],
  },
  {
    slug: "first-website-with-ai",
    title: "Your first website with an AI coding agent, step by step",
    description:
      "A practical walkthrough of the loop we teach in Lesson 1: one safe instruction, a visible plan, a readable diff, and a result you can verify.",
    date: "2026-11-20",
    minutes: 7,
    tag: "Tutorial",
    body: [
      "The first thing to understand about AI coding tools is that they are not autocomplete and not magic. They are a fast, literal colleague who can read files, propose changes, and run commands — and who will happily do the wrong thing if you are vague.",
      "So the first skill is not prompting. It is the loop: describe one outcome, ask for a plan, approve the plan, review the diff, verify the result.",
      "Step one: pick a tiny, safe task. Not 'build my company website'. Something like: 'Add a contact section to the landing page with a name, email and message field. Keep the existing design. Do not change any other file.' Small tasks produce small diffs, and small diffs are reviewable.",
      "Step two: ask for the plan before the change. A good agent will list the files it intends to touch. You approve or correct. This single habit prevents most disasters.",
      "Step three: read the diff. You do not need to understand every line of code. You need to check two things: did it change only what you asked, and does the result do what you wanted?",
      "Step four: verify in the browser. Open the page, click the button, submit the form. If something is off, say what you see, not what you think is wrong in the code. 'The submit button is cut off on my phone' is a better instruction than 'the padding is wrong'.",
      "Step five: save the working version. Agents make mistakes; version control means a bad change costs you thirty seconds, not a weekend.",
      "That is the loop. It takes ten minutes to learn and a career to master. Everything else — memory, skills, connectors, agents — is this loop, repeated and automated.",
    ],
  },
  {
    slug: "ai-coding-course-bangalore",
    title: "Choosing an AI coding course in Bangalore: eight things to check",
    description:
      "A checklist for anyone comparing AI or full-stack courses in Bangalore — written by people who think most of the market is overpriced.",
    date: "2026-11-12",
    minutes: 6,
    tag: "Guide",
    body: [
      "Bangalore has more coding institutes per square kilometre than almost anywhere in India. Most are not dishonest. Many are just expensive, and the sales process is designed to hide that until it is too late. Here is what to check before you pay anyone.",
      "One: is the full price written down, publicly, with GST included? If the price only appears in a sales call, that is a pricing strategy, not a fee.",
      "Two: what is the batch size, and is it capped in writing? '150-seat lab' and '30 students per trainer' are different claims. Ask which one applies to your batch.",
      "Three: who teaches, and will the same person answer your questions next month? Look for the trainer's name and their actual work, not a stock photo.",
      "Four: what do you build? Ask for the list of projects. A syllabus of topics is easy to copy; a list of deliverables is harder.",
      "Five: what happens when you get stuck? Support in a WhatsApp group of 300 people is not support. One trainer per batch who answers within a day is.",
      "Six: is placement promised? If yes, read the conditions. 'Placement assistance' usually means a resume template and a job board. Nobody can promise a job you have to earn yourself.",
      "Seven: can you visit? A real classroom can be visited before you pay. A Zoom-only operation cannot.",
      "Eight: what is the refund policy, in writing, before payment? If it only exists verbally, it does not exist.",
      "We built Nexora Academy to pass this checklist without a sales call. But the checklist works on any institute — including us. Use it.",
    ],
  },
  {
    slug: "ai-for-digital-marketers",
    title: "Five marketing tasks you can automate with AI this month",
    description:
      "For digital marketers: the workflows where an AI agent actually saves hours, and the ones where it quietly costs you a client.",
    date: "2026-11-04",
    minutes: 6,
    tag: "Marketers",
    body: [
      "Every marketer has been told AI will '10x their output'. Then they try it, get generic captions, and go back to writing everything by hand. The gap is not the model. It is the workflow.",
      "Here are five tasks that work, in order of how quickly they pay off.",
      "Content calendars from your own material. Feed the agent your last twenty posts, your product pages and your brand rules. Ask for a month of topics with angles, not captions. Review the angles yourself. This is a two-hour task collapsed into twenty minutes.",
      "Repurposing one long piece into platform drafts. A webinar recording or blog post becomes a LinkedIn post, five short-video scripts and an email. The agent drafts; you edit for voice. Never publish agent drafts unchecked — the audience can tell.",
      "SEO pages that match search intent. The agent can outline and draft location pages or comparison pages from a template you define once. The skill is in the template: your structure, your examples, your internal links.",
      "Client reporting. Pull the numbers into one file, and have the agent write the narrative — what changed, what it means, what you will do next. Marketers lose entire Fridays to this.",
      "Landing page variants for A/B tests. The agent can produce three variants from your control page with a defined variable changed. You still need traffic, tracking and judgement.",
      "What does not work: handing the agent your brand without context, publishing without editing, and automating client communication. The last one is how you lose a client politely and permanently.",
      "The Marketer track in our program is built around these five workflows, using the same operating loop as the Builder track: instruct, approve, verify.",
    ],
  },
  {
    slug: "no-code-ai-real-apps",
    title: "\"No code\" does not mean \"no understanding\"",
    description:
      "Why we teach judgement instead of syntax — and what a non-coder actually needs to know to build software that works.",
    date: "2026-10-26",
    minutes: 5,
    tag: "Method",
    body: [
      "The promise of no-code is that you do not need to learn programming. That is true. The promise that you do not need to learn anything is false, and it is how people end up with an app that loses their data.",
      "When an AI writes code, four kinds of judgement still belong to you.",
      "Scope. The agent will build what you asked for, including the parts you did not think through. Knowing what to ask for — and what to leave for later — is the core skill.",
      "Permissions. Which files may the agent change? May it run a command that deletes a folder? May it connect to your live database? These answers are decisions, not technical details.",
      "Verification. Does the login actually work when the password is wrong? Does the form save to the database? Can you find the record? You do not need to read the code to test the behaviour, but you do need to test.",
      "Consequences. Who can see this data? What happens if the server restarts? What does the client own when you hand over the project? These are business questions with technical answers, and the AI will not ask them for you.",
      "Our lessons teach the loop that produces this judgement: describe, plan, approve, verify. Syntax is optional. Judgement is not.",
    ],
  },
  {
    slug: "first-freelance-client",
    title: "Getting your first freelance client in Bangalore (without a portfolio site)",
    description:
      "A realistic first-client playbook for students and career switchers: what to sell, where to find buyers, and what to charge.",
    date: "2026-10-18",
    minutes: 6,
    tag: "Earning",
    body: [
      "We do not promise income. We do promise that the skill can pay, and the first client is usually closer than people think. Here is the playbook we give our Builder-track students.",
      "Start with businesses you already know. Your uncle's shop, your friend's gym, the clinic downstairs. They have a real problem — no website, a broken booking form, invoices written by hand — and they will give you honest feedback because they know you.",
      "Sell one small, concrete outcome. Not 'a website'. 'A one-page site with your menu, location and a WhatsApp button, live on your own domain, in ten days.' Small scopes close fast and teach you delivery.",
      "Price the first project low but not free. ₹5,000–₹10,000 for a first project is normal in Bengaluru. Free work attracts clients who do not value the result; a small fee makes it real for both sides.",
      "Use the project as proof. Screenshot the before and after, get a one-line testimonial, and ask for a referral to one other business owner. That referral is worth more than any ad.",
      "Then raise your price. The second project is ₹15,000, the third ₹25,000. Your price grows with your proof, not with your confidence.",
      "Two traps. Building a portfolio site instead of finding a client — clients buy solved problems, not portfolios. And taking a big project before you can deliver — one failed project in a small community follows you for years.",
      "The program's final lessons cover deployment and a thirty-day routine that turns this into a repeatable habit. The skill is the same loop; the client work is the practice.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
