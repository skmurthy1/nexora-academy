import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { posts } from "@/content/blog";
import { legalDocs } from "@/content/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.appUrl.replace(/\/$/, "");
  const routes = ["", "/curriculum", "/batches", "/pricing", "/about", "/faq", "/contact", "/blog", "/apply"];
  const now = new Date();

  const pages = ["en", "kn"].flatMap((locale) =>
    routes.map((r) => ({
      url: `${base}/${locale}${r}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: r === "" ? 1 : r === "/apply" || r === "/pricing" ? 0.9 : 0.7,
    })),
  );

  const blog = posts.map((p) => ({
    url: `${base}/en/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const legal = legalDocs.map((d) => ({
    url: `${base}/en/legal/${d.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  return [...pages, ...blog, ...legal];
}
