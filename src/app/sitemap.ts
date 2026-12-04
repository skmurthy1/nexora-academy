import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { posts } from "@/content/blog";
import { legalDocs } from "@/content/legal";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.appUrl.replace(/\/$/, "");
  const routes = ["", "/curriculum", "/batches", "/pricing", "/about", "/faq", "/contact", "/blog", "/apply", "/verify"];
  const now = new Date();

  const pages = ["en", "kn"].flatMap((locale) =>
    routes.map((r) => ({
      url: `${base}/${locale}${r}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: r === "" ? 1 : r === "/apply" || r === "/pricing" ? 0.9 : 0.7,
    })),
  );

  const blog = ["en", "kn"].flatMap((locale) =>
    posts.map((p) => ({
      url: `${base}/${locale}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  );

  const legal = ["en", "kn"].flatMap((locale) =>
    legalDocs.map((d) => ({
      url: `${base}/${locale}/legal/${d.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  );

  return [...pages, ...blog, ...legal];
}
