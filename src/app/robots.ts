import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Admin, API and post-purchase pages are not meant for search results.
      disallow: ["/admin", "/api/", "/products/ai-cashflow/success", "/products/ai-cashflow/thank-you"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
