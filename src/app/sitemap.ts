import type { MetadataRoute } from "next";
import { getPayloadClient } from "@/lib/payload";
import { SITE_URL } from "@/lib/seo/site";

// Built per request so new products show up without a redeploy.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/products`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/products/ai-cashflow`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  try {
    const payload = await getPayloadClient();
    const { docs } = await payload.find({ collection: "products", limit: 200, depth: 0 });
    for (const p of docs) {
      if (!p.slug || p.slug === "ai-cashflow") continue;
      entries.push({
        url: `${SITE_URL}/products/${p.slug}`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  } catch (err) {
    console.error("[sitemap] could not load products:", err);
  }

  return entries;
}
