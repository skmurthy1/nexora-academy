import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { env } from "@/lib/env";
import { posts, getPost } from "@/content/blog";
import { Badge } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({
    locale,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.description,
    type: "article",
    date: post.date,
  });
}

export default async function PostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Nexora Academy" },
    publisher: { "@type": "Organization", name: "Nexora Academy", url: env.appUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article aria-label={post.title} className="container-x max-w-3xl py-12 sm:py-16">
        <Link href={`/${locale}/blog`} className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft hover:text-ink">
          <ArrowLeft className="size-3.5" /> Blog
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge tone="brand">{post.tag}</Badge>
          <span className="text-xs text-ink-soft">
            {formatDate(post.date, locale)} · {post.minutes} min
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">{post.title}</h1>
        <p className="mt-4 text-base leading-7 text-ink-soft">{post.description}</p>
        <div className="mt-8 space-y-5 border-t border-line pt-8">
          {post.body.map((p) => (
            <p key={p.slice(0, 40)} className="text-[15px] leading-7 text-ink/90">
              {p}
            </p>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-line bg-paper p-6">
          <p className="text-sm font-semibold text-ink">Learn this hands-on</p>
          <p className="mt-1 text-sm text-ink-soft">Ten lessons, ₹5,000 once, twelve months of support. Bengaluru lab or online.</p>
          <ButtonLink href={`/${locale}/apply`} className="mt-4">
            Apply for the next batch
          </ButtonLink>
        </div>
      </article>
    </>
  );
}
