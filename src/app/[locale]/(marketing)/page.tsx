import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, ShieldCheck, Sparkles, Users, Server, Zap, Wifi, Bath, Laptop } from "lucide-react";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { env } from "@/lib/env";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/card";
import { FaqList } from "@/components/marketing/faq-list";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return pageMeta({ locale, path: "", title: m.meta.title, description: m.meta.description, absoluteTitle: true });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);
  const lp = (p: string) => `/${locale}${p}`;

  const faqPreview = m.faqPage.items.slice(0, 6);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: m.meta.title,
      description: m.meta.description,
      provider: { "@type": "Organization", name: "Nexora Academy", sameAs: env.appUrl },
      offers: { "@type": "Offer", price: "5000", priceCurrency: "INR", category: "Paid" },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: ["onsite", "online"],
        location: { "@type": "Place", name: "Nexora Academy, Bengaluru" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: m.faqPage.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="hero-glow relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div>
            <Badge tone="brand" className="mb-5 gap-1.5 bg-white/70">
              <Sparkles className="size-3.5" />
              {m.home.eyebrow}
            </Badge>
            <h1 className="h1">
              {m.home.title} <span className="text-brand-600">{m.home.titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink-soft sm:text-lg">{m.home.subtitle}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href={lp("/apply")} size="lg">
                {m.home.primaryCta}
                <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href={lp("/curriculum")} size="lg" variant="outline">
                {m.home.secondaryCta}
              </ButtonLink>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs font-medium text-ink-soft">
              <ShieldCheck className="size-4 text-success-600" />
              {m.home.trust}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7 sm:grid-cols-4">
              {m.home.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs font-medium uppercase tracking-wider text-ink-soft">{s.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Product mock */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-200/40 via-transparent to-accent-300/30 blur-2xl" aria-hidden />
            <div className="relative rounded-2xl border border-line bg-white shadow-xl shadow-ink/5">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>
                <span className="text-[11px] font-medium text-ink-soft">Ai Agents · Lesson 1 task</span>
                <Badge tone="success" className="text-[10px]">{m.common.active}</Badge>
              </div>
              <div className="space-y-4 p-5">
                <div className="rounded-xl bg-paper p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Your instruction</p>
                  <p className="mt-2 text-[13px] leading-6 text-ink">
                    “Build a one-page invoice preview for a small shop. Keep the design simple, mobile-first, and show GST separately. Tell me which files changed.”
                  </p>
                </div>
                <div className="grid gap-2">
                  {[
                    { label: "Read the project", done: true },
                    { label: "Plan the change", done: true },
                    { label: "Build invoice page", done: true },
                    { label: "Run a check", done: false },
                    { label: "Summarise + diff", done: false },
                  ].map((step) => (
                    <div key={step.label} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2">
                      <span className={`grid size-5 place-items-center rounded-full text-[10px] ${step.done ? "bg-success-50 text-success-600" : "bg-paper text-ink-soft"}`}>
                        {step.done ? <Check className="size-3" /> : "·"}
                      </span>
                      <span className="text-[13px] text-ink">{step.label}</span>
                      {step.done ? <span className="ml-auto text-[10px] font-medium text-success-600">done</span> : <span className="ml-auto text-[10px] text-ink-soft">running</span>}
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-line bg-ink px-4 py-3 font-mono text-[11px] leading-5 text-white/80">
                  <span className="text-success-400">+</span> export default function Invoice() {"{"}
                  <br />
                  &nbsp;&nbsp;<span className="text-[#fcd34d]">return</span> &lt;GstTable items=&#123;items&#125; /&gt;;
                  <br />
                  {"}"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-line bg-ink py-16 text-[#fff] sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fbbf24]">{m.home.problem.eyebrow}</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{m.home.problem.title}</h2>
            <p className="mt-4 text-sm leading-7 text-white/60">{m.home.problem.body}</p>
          </div>
          <div className="self-center rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <ul className="grid gap-3 sm:grid-cols-2">
              {m.home.problem.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-white/70">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-danger-600/20 text-[11px] text-[#ffa3a3]">✕</span>
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-5 text-sm font-semibold text-[#fff]">{m.home.problem.counter}</p>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="border-b border-line py-16 sm:py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">{m.home.outcomes.eyebrow}</p>
            <h2 className="h2 mt-3">{m.home.outcomes.title}</h2>
            <p className="mt-3 text-sm leading-7 text-ink-soft">{m.home.outcomes.subtitle}</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {m.home.outcomes.items.map((item, i) => (
              <div key={item.title} className="rounded-2xl border border-line bg-white p-6 transition hover:border-brand-200 hover:shadow-sm">
                <span className="text-[11px] font-semibold tracking-wider text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="border-b border-line bg-paper py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">{m.home.curriculum.eyebrow}</p>
              <h2 className="h2 mt-3">{m.home.curriculum.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{m.home.curriculum.subtitle}</p>
            </div>
            <ButtonLink href={lp("/curriculum")} variant="outline" className="shrink-0">
              {m.home.curriculum.cta}
              <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {m.home.curriculum.stages.map((stage) => (
              <li key={stage.no} className="flex gap-5 rounded-2xl border border-line bg-white p-6">
                <span className="text-2xl font-semibold tracking-tight text-brand-600">{stage.no}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-ink">{stage.title}</h3>
                    <Badge>{stage.lessons}</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{stage.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Facility */}
      <section className="border-b border-line py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{m.home.facility.eyebrow}</p>
            <h2 className="h2 mt-3">{m.home.facility.title}</h2>
            <p className="mt-4 text-sm leading-7 text-ink-soft">{m.home.facility.body}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {m.home.facility.items.map((item, i) => {
                const Icon = [Users, Laptop, Wifi, Zap, Server, Bath][i] ?? Check;
                return (
                  <li key={item} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-sm text-ink">
                    <Icon className="size-4 shrink-0 text-brand-600" />
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="grid content-start gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-[#fff]">
              <p className="text-5xl font-semibold tracking-tight">10,000</p>
              <p className="mt-1 text-sm text-white/70">sq ft · Bengaluru</p>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 text-sm">
                <div><p className="text-white/50">Seats</p><p className="font-semibold">150</p></div>
                <div><p className="text-white/50">UPS</p><p className="font-semibold">6 hours</p></div>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Infrastructure</p>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                <li className="flex items-center gap-2"><Server className="size-4 text-brand-600" /> Own servers + VPS</li>
                <li className="flex items-center gap-2"><Wifi className="size-4 text-brand-600" /> High-speed internet</li>
                <li className="flex items-center gap-2"><Laptop className="size-4 text-brand-600" /> Laptops provided</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-brand-600" /> Deploy on real infrastructure</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-b border-line bg-paper py-16 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{m.home.pricing.eyebrow}</p>
            <h2 className="h2 mt-3">{m.home.pricing.title}</h2>
            <p className="mt-4 text-sm leading-7 text-ink-soft">{m.home.pricing.subtitle}</p>
            <p className="mt-4 flex items-center gap-2 text-xs font-medium text-ink-soft">
              <ShieldCheck className="size-4 text-success-600" />
              {m.home.pricing.safeguard}
            </p>
          </div>
          <div className="rounded-3xl border border-brand-200 bg-white p-8 shadow-lg shadow-brand-900/5">
            <div className="flex items-end gap-2">
              <span className="text-5xl font-semibold tracking-tight text-ink">{m.home.pricing.price}</span>
              <span className="pb-2 text-sm text-ink-soft">{m.home.pricing.period}</span>
            </div>
            <p className="mt-2 text-xs text-ink-soft">{m.home.pricing.note}</p>
            <ul className="mt-6 space-y-3">
              {m.home.pricing.inclusions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-success-600" />
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href={lp("/apply")} size="lg" className="mt-7 w-full">
              {m.home.pricing.cta}
            </ButtonLink>
            <p className="mt-3 text-center text-xs text-ink-soft">
              <Link href={lp("/legal/refund")} className="underline underline-offset-2 hover:text-ink">
                {m.legal.refund.title}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="border-b border-line py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow">{m.home.promises.eyebrow}</p>
          <h2 className="h2 mt-3">{m.home.promises.title}</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {m.home.promises.items.map((item, i) => (
              <div key={item.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  {[ShieldCheck, Users, Check, Sparkles][i] ? (() => { const I = [ShieldCheck, Users, Check, Sparkles][i]!; return <I className="size-4" />; })() : null}
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + final */}
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">{m.home.faq.eyebrow}</p>
            <h2 className="h2 mt-3">{m.home.faq.title}</h2>
            <ButtonLink href={lp("/faq")} variant="outline" className="mt-6">
              {m.home.faq.cta}
            </ButtonLink>
          </div>
          <FaqList items={faqPreview} />
        </div>
      </section>

      <section className="border-t border-line bg-brand-950 py-16 text-[#fff] sm:py-20">
        <div className="container-x text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{m.home.finalCta.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/60">{m.home.finalCta.body}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href={lp("/apply")} size="lg" variant="accent">
              {m.home.finalCta.cta}
              <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href={lp("/contact")} size="lg" variant="outline" className="border-white/20 bg-transparent text-[#fff] hover:bg-white/10">
              {m.home.finalCta.secondary}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
