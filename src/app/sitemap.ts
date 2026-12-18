import type { MetadataRoute } from "next";
import { cases } from "@/data/cases";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...cases.map((c) => ({
      url: `${SITE_URL}/cases/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
