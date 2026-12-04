import type { Metadata } from "next";

export const siteName = "Nexora Academy";

export function pageMeta(opts: {
  locale: string;
  path: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  date?: string;
}): Metadata {
  const { locale, path, title, description, absoluteTitle, type = "website", date } = opts;
  const url = `/${locale}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `/en${path}`,
        kn: `/kn${path}`,
        "x-default": `/en${path}`,
      },
      types: { "application/rss+xml": "/feed.xml" },
    },
    openGraph: {
      type,
      title,
      description,
      url,
      siteName,
      locale: locale === "kn" ? "kn_IN" : "en_IN",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${siteName} — ${title}` }],
      ...(date ? { publishedTime: date } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}
