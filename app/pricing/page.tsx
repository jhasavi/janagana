import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { PageShell } from "@/components/marketing/page-shell";
import { FaqList } from "@/components/marketing/faq-list";
import { JsonLd } from "@/components/marketing/json-ld";
import { configuredAppUrl } from "@/lib/environment";
import { TOP_FAQS } from "@/lib/faq";
import { DEMO_URL, SUPPORT_EMAIL, pageMetadata } from "@/lib/marketing";

export const metadata = pageMetadata({
  title: "Pricing: free, with no platform fee",
  description:
    "JanaGana is free for community organizations: no platform fee and no pre-filled donor tips. Optional done-for-you setup and migration from $199.",
  path: "/pricing",
});

const FREE = [
  "Members, tiers, and Stripe subscriptions with renewals",
  "Events, ticketing, QR check-in",
  "One-time and recurring donations, campaigns, peer-to-peer pages",
  "Contacts CRM, households, CSV import and export",
  "Member portal and digital membership card",
  "Unlimited admins and contacts",
];

const SETUP = [
  { name: "Starter", price: "$199", text: "Import one spreadsheet or export, set up tiers and your first event." },
  { name: "Standard", price: "$499", text: "Everything in Starter plus donation pages, portal on your website, and a training call." },
  { name: "Full migration", price: "$999", text: "Switching from Raklet, Join It, WildApricot, or Givebutter with history and a team walkthrough." },
];

function pricingJsonLd() {
  const url = configuredAppUrl();
  const offer = (name: string, price: string, description: string) => ({
    "@type": "Offer",
    name,
    price,
    priceCurrency: "USD",
    description,
    url: `${url}/pricing`,
  });
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "JanaGana",
    description: "Membership, event and donation software with a built-in CRM for community organizations.",
    brand: { "@id": `${url}/#organization` },
    offers: [
      offer("Free", "0", "No monthly fee and no JanaGana platform fee. Stripe processing billed at cost."),
      ...SETUP.map((tier) => offer(`${tier.name} setup (one-time)`, tier.price.replace("$", ""), tier.text)),
    ],
  };
}

export default function PricingPage() {
  const contact = SUPPORT_EMAIL ? `mailto:${SUPPORT_EMAIL}?subject=JanaGana%20setup` : DEMO_URL;
  return (
    <PageShell>
      <JsonLd data={pricingJsonLd()} />
      <section className="mx-auto max-w-6xl px-6 py-14">
        <p className="jg-eyebrow">Pricing</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Free for community organizations. Honest about everything else.
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          No JanaGana platform fee on your dues, tickets, or donations. Card processing is billed at
          Stripe&apos;s rate through your own Stripe account.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="jg-card p-6">
            <h2 className="text-xl font-bold text-foreground">Free</h2>
            <p className="mt-1 text-3xl font-extrabold text-foreground">$0<span className="text-base font-medium text-muted-foreground"> / month</span></p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              {FREE.map((item) => (
                <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>
              ))}
            </ul>
            <ButtonLink href="/sign-up" size="lg" className="mt-6">Start free</ButtonLink>
          </div>

          <div className="jg-card p-6">
            <h2 className="text-xl font-bold text-foreground">Done-for-you setup</h2>
            <p className="mt-1 text-sm text-muted-foreground">One-time. Optional. We do the data entry so you don&apos;t have to.</p>
            <ul className="mt-5 space-y-4 text-sm">
              {SETUP.map((tier) => (
                <li key={tier.name}>
                  <p className="font-bold text-foreground">{tier.name} — {tier.price}</p>
                  <p className="text-muted-foreground">{tier.text}</p>
                </li>
              ))}
            </ul>
            {contact ? (
              <ButtonLink href={contact} variant="secondary" size="lg" className="mt-6">Ask about setup</ButtonLink>
            ) : null}
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-border/80 p-6">
          <h2 className="text-lg font-bold text-foreground">Fees, plainly</h2>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-muted-foreground">
            <li>Stripe charges card processing and payout fees to your organization; we show them before checkout.</li>
            <li>Donors are offered an optional contribution to JanaGana. It is never pre-selected, and the total is shown before payment.</li>
            <li>Pro features (broadcast email, custom domain, brand theming, advanced reports) are planned. Everything listed under Free stays free.</li>
          </ul>
        </div>

        <div className="mt-14 max-w-3xl">
          <FaqList faqs={TOP_FAQS} heading="Pricing questions" />
        </div>
      </section>
    </PageShell>
  );
}
