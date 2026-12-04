import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/en/portal", "/kn/portal", "/en/admin", "/kn/admin", "/en/pay", "/kn/pay", "/api/"],
      },
    ],
    sitemap: `${env.appUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
