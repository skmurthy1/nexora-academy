import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const base = env.appUrl.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/en/portal",
          "/kn/portal",
          "/en/admin",
          "/kn/admin",
          "/en/pay",
          "/kn/pay",
          "/en/login",
          "/kn/login",
          "/en/register",
          "/kn/register",
          "/en/forgot-password",
          "/kn/forgot-password",
          "/en/reset-password",
          "/kn/reset-password",
          "/api/",
        ],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
