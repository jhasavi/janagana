// Booking link for "Book a demo" (Calendly, Cal.com, …). Demo CTAs are hidden until it is set.
export const DEMO_URL = process.env.NEXT_PUBLIC_DEMO_URL?.trim() || null;

export const SITE_TITLE = "Membership & Event Software with Built-in CRM";
export const SITE_DESCRIPTION =
  "Run memberships, events, ticketing and payments from one easy dashboard with a built-in CRM. Free to start for nonprofits and small businesses.";

// Public support address shown on legal pages. Set NEXT_PUBLIC_SUPPORT_EMAIL (e.g. support@yourdomain).
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || null;
export const LEGAL_LAST_UPDATED = "November 13, 2026";

export const SITE_NAME = "JanaGana";

// Date content pages were last reviewed. Bump it when copy or competitor facts change; it feeds sitemap lastModified.
export const CONTENT_LAST_UPDATED = "2026-12-10";

type PageMetadataInput = { title: string; description: string; path: string };

/** Title, description, canonical, Open Graph and Twitter for a public marketing page. */
export function pageMetadata({ title, description, path }: PageMetadataInput) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website" as const, siteName: SITE_NAME, title, description, url: path },
    twitter: { card: "summary_large_image" as const, title, description },
  };
}

type SitemapPage = { path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number };

/** Static public pages. Dynamic /vs and /for pages are added from their data modules in app/sitemap.ts. */
export const MARKETING_PAGES: SitemapPage[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/pricing", changeFrequency: "monthly", priority: 0.9 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "yearly", priority: 0.5 },
  { path: "/security", changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];
