import type { Faq } from "@/components/marketing/json-ld";

// Answers are written to be quoted on their own: each one opens with the direct answer.
// Keep them factual. Anything planned is labelled as planned.
export const FAQS: Faq[] = [
  {
    q: "Is JanaGana free?",
    a: "Yes. JanaGana is free for community organizations, with no monthly fee and no JanaGana platform fee on dues, tickets or donations. Card processing is billed at Stripe's standard rate through your organization's own Stripe account. Optional paid setup ($199, $499 or $999 one-time) is available if you want us to do the data entry and migration.",
  },
  {
    q: "How does JanaGana make money if it's free?",
    a: "From optional one-time setup and migration packages, and an optional contribution donors can choose to add at checkout. That contribution is never pre-selected, and the total is shown before payment. A paid Pro plan with features like broadcast email and custom domains is planned; everything in the free plan stays free.",
  },
  {
    q: "Who is JanaGana for?",
    a: "Volunteer-run community organizations, typically with 50 to 2,000 members: cultural associations, temples and gurdwaras, youth sports clubs, alumni chapters, PTOs, and small nonprofits and member-based businesses. It is built for a treasurer or president who needs memberships, events and donations in one place without a full-time admin.",
  },
  {
    q: "What does JanaGana do?",
    a: "It combines a contacts CRM, membership tiers with Stripe subscriptions and renewal reminders, events with ticketing and QR check-in, one-time, recurring and peer-to-peer donations, a payments ledger with printable receipts, a communications outbox, a member portal, and a digital membership card.",
  },
  {
    q: "Do I have to replace my website?",
    a: "No. JanaGana plugs into the website you already have. You link to or embed the member portal, event, join and donate pages on your existing site instead of moving to a new website builder.",
  },
  {
    q: "Can members renew automatically?",
    a: "Yes. Membership tiers can be set to renew through Stripe subscriptions. Admins get a renewals desk that shows expiring, expired and payment-failed members, and automated reminder emails go out before renewal dates.",
  },
  {
    q: "Can I sell event tickets and check people in?",
    a: "Yes. You can publish events, sell tickets with member pricing through Stripe Checkout, and check attendees in at the door by scanning their QR code with a phone camera or typing the code.",
  },
  {
    q: "Does JanaGana handle recurring donations and donation receipts?",
    a: "Yes. Donors can give once or monthly. Every payment gets a printable receipt, and you can export a year-end giving summary per donor as a CSV.",
  },
  {
    q: "Can donors cover the processing fee?",
    a: "Yes. Donation, membership and event checkouts can offer donors the option to cover the card processing fee, so your organization receives the full amount.",
  },
  {
    q: "How do I move my members from a spreadsheet or another tool?",
    a: "Upload a CSV or Excel file on the import page. JanaGana reads Raklet exports directly and maps common spreadsheet columns, and each imported record is tagged with where it came from. Imports are limited to 5 MB or 2,500 rows per file. If you'd rather not do it yourself, the paid setup packages include migration.",
  },
  {
    q: "Can I export my data?",
    a: "Yes. Contacts, filtered member lists and giving summaries export to CSV at any time, for example to use in Mailchimp. Your payment data also stays in your own Stripe account.",
  },
  {
    q: "Do members get their own login?",
    a: "Yes. Members sign in to the portal with a magic link (no password) to see their membership status, renew, update their profile and view their activity.",
  },
  {
    q: "Can I have more than one admin?",
    a: "Yes. Admin seats are unlimited on the free plan, and you can give board members view-only access.",
  },
  {
    q: "Where does the money go?",
    a: "Directly to your organization's Stripe account. JanaGana never holds your funds; payouts follow your Stripe payout schedule.",
  },
];

/** The handful shown on the homepage and pricing page. */
export const TOP_FAQS = FAQS.filter((faq) =>
  [
    "Is JanaGana free?",
    "How does JanaGana make money if it's free?",
    "Do I have to replace my website?",
    "How do I move my members from a spreadsheet or another tool?",
    "Where does the money go?",
  ].includes(faq.q),
);
