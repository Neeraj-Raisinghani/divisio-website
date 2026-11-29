import type { MetadataRoute } from "next";

const BASE = "https://divisio.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: BASE,                                          lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/product`,                            lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/product/debt-simplification`,        lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/product/flexible-splits`,            lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/product/real-time-balances`,         lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/product/group-management`,           lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/product/settle-summary`,             lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/use-cases`,                           lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/about`,                               lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/changelog`,                           lastModified: now, changeFrequency: "weekly",  priority: 0.5 },
    { url: `${BASE}/contact`,                             lastModified: now, changeFrequency: "yearly",  priority: 0.4 },
  ];
}
