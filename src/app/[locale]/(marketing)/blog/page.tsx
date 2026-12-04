import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getMessages } from "@/messages";
import { isLocale } from "@/lib/i18n";
import { posts, getPost } from "@/content/blog";
import { PageHeader } from "@/components/marketing/page-header";
import { Badge } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta({
    locale,
    path: "/blog",
    title: "Blog",
    description: "Notes on AI-assisted software, prices, and building a practice in Bengaluru.",
  });
}

export default async function BlogIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <PageHeader eyebrow="Blog" title="Notes on building, honestly" subtitle={locale === "kn" ? "ಲೇಖನಗಳು ಸದ್ಯಕ್ಕೆ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿವೆ." : "Essays on AI-assisted software, pricing and the training market."} />
      <section className="py-12 sm:py-16">
        <div className="container-x">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/${locale}/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition hover:border-brand-200 hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="brand">{post.tag}</Badge>
                  <span className="text-xs text-ink-soft">{post.minutes} min</span>
                </div>
                <h2 className="mt-4 text-base font-semibold leading-snug text-ink group-hover:text-brand-700">{post.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-soft">{post.description}</p>
                <p className="mt-auto pt-4 text-xs text-ink-soft">{formatDate(post.date, locale)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
