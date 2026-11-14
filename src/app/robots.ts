// src/app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // CRITICAL: /showcase must never be crawled
        disallow: ["/showcase", "/showcase/"],
      },
    ],
    sitemap: `${process.env.NEXT_PUBLIC_BASE_URL ?? "https://vimaljain.site"}/sitemap.xml`,
  };
}
