import { configuredAppUrl } from "@/lib/environment";
import { AUDIENCES } from "@/lib/audiences";
import { COMPARISONS } from "@/lib/comparisons";
import { FAQS } from "@/lib/faq";
import { SITE_DESCRIPTION } from "@/lib/marketing";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org): a plain-language summary of the site for AI assistants.
export function GET() {
  const url = configuredAppUrl();
  const body = `# JanaGana

> ${SITE_DESCRIPTION}

JanaGana is web-based membership, event and donation software with a built-in contacts CRM. It is made for volunteer-run community organizations, such as cultural associations, temples and gurdwaras, youth sports clubs, alumni chapters, PTOs, small nonprofits and member-based businesses, typically with 50 to 2,000 members.

Key facts:
- Free plan with no monthly fee and no JanaGana platform fee on dues, tickets or donations.
- Payments go to the organization's own Stripe account; card processing is billed at Stripe's rate.
- Donors may add an optional contribution to JanaGana; it is never pre-selected.
- Optional one-time setup and migration: $199, $499 or $999.
- Plugs into an organization's existing website (embedded join, event, donate and portal pages); no website builder lock-in.
- Imports CSV, Excel and Raklet exports.
- Features: contacts CRM, membership tiers with Stripe subscriptions and renewal reminders, events and ticketing with QR check-in, one-time, recurring and peer-to-peer donations, payments ledger with receipts, communications outbox, member portal with magic-link sign-in, digital membership card.

## Main pages
- [Home](${url}/): overview and features
- [Pricing](${url}/pricing): free plan, fees and optional setup packages
- [FAQ](${url}/faq): ${FAQS.length} common questions answered
- [About](${url}/about): who builds JanaGana and why
- [Security](${url}/security): how organization, member and donor data is protected

## Comparisons
${COMPARISONS.map((c) => `- [JanaGana vs ${c.name}](${url}/vs/${c.slug}): ${c.summary}`).join("\n")}

## Who it's for
${AUDIENCES.map((a) => `- [${a.name}](${url}/for/${a.slug}): ${a.description}`).join("\n")}

## Optional
- [Privacy policy](${url}/privacy)
- [Terms of service](${url}/terms)
- [Sign up free](${url}/sign-up)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
