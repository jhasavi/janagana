import type { MetadataRoute } from "next";
import { configuredAppUrl } from "@/lib/environment";

const DISALLOW = ["/api/", "/dashboard", "/select-organization", "/onboarding", "/sign-in", "/sign-up"];

// Named explicitly so the choice to let AI search and training crawlers read the public site is deliberate
// and easy to change per bot.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${configuredAppUrl()}/sitemap.xml`,
  };
}
