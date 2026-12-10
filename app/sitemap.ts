import type { MetadataRoute } from "next";
import { configuredAppUrl } from "@/lib/environment";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = configuredAppUrl();
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/pricing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/sign-up`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/security`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
