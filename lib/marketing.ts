// Booking link for "Book a demo" (Calendly, Cal.com, …). Demo CTAs are hidden until it is set.
export const DEMO_URL = process.env.NEXT_PUBLIC_DEMO_URL?.trim() || null;

export const SITE_TITLE = "Membership & Event Software with Built-in CRM";
export const SITE_DESCRIPTION =
  "Run memberships, events, ticketing and payments from one easy dashboard with a built-in CRM. Free to start for nonprofits and small businesses.";

// Public support address shown on legal pages. Set NEXT_PUBLIC_SUPPORT_EMAIL (e.g. support@yourdomain).
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || null;
export const LEGAL_LAST_UPDATED = "November 13, 2026";
