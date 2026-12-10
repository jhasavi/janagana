import type { MetadataRoute } from "next";
import { configuredAppUrl } from "@/lib/environment";
import { AUDIENCES } from "@/lib/audiences";
import { COMPARISONS } from "@/lib/comparisons";
import { CONTENT_LAST_UPDATED, MARKETING_PAGES } from "@/lib/marketing";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = configuredAppUrl();
  const lastModified = new Date(CONTENT_LAST_UPDATED);
  const pages = [
    ...MARKETING_PAGES,
    ...COMPARISONS.map((c) => ({ path: `/vs/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...AUDIENCES.map((a) => ({ path: `/for/${a.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
  return pages.map((page) => ({
    url: `${base}${page.path}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
