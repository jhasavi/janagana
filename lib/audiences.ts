import type { Faq } from "@/components/marketing/json-ld";

// Audience landing pages for /for/[audience]. Wording mirrors how people phrase searches and AI prompts.
export type Audience = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  jobs: { title: string; text: string }[];
  faqs: Faq[];
};

const FREE_FAQ: Faq = {
  q: "How much does it cost?",
  a: "JanaGana is free, with no JanaGana platform fee. Card processing is billed at Stripe's rate through your own Stripe account. Optional one-time setup starts at $199.",
};

export const AUDIENCES: Audience[] = [
  {
    slug: "temples-and-gurdwaras",
    name: "Temples & gurdwaras",
    title: "Free membership and donation software for temples and gurdwaras",
    description:
      "Track members and families, take recurring donations, sell festival and event tickets, and issue donation receipts. Free, with no platform fee.",
    intro:
      "JanaGana gives temples, gurdwaras and other faith communities one place to manage member families, recurring and one-time donations, festival and puja event registrations, and receipts, run by volunteers and free to use.",
    jobs: [
      { title: "Family memberships", text: "Group members into households with one paying contact, and see each family's giving and event history." },
      { title: "Recurring donations", text: "Monthly giving through Stripe, with printable receipts and a year-end giving summary per donor." },
      { title: "Festivals and events", text: "Registrations and tickets with member pricing, and QR check-in at the door." },
      { title: "Fundraising campaigns", text: "Building-fund or festival campaigns with peer-to-peer pages that roll up to one goal." },
    ],
    faqs: [
      FREE_FAQ,
      { q: "Can we give donors receipts?", a: "Yes. Every payment has a printable receipt, and you can export a year-end giving summary for each donor." },
      { q: "Can several volunteers manage it?", a: "Yes. Admin seats are unlimited, and board members can be given view-only access." },
    ],
  },
  {
    slug: "cultural-associations",
    name: "Cultural associations",
    title: "Membership software for cultural and community associations",
    description:
      "Annual memberships, cultural event ticketing, donations and a member directory for diaspora and cultural associations. Free, with no platform fee.",
    intro:
      "JanaGana was built alongside community associations such as Namaste Boston. It handles annual dues, festival and cultural-event ticketing, donations and an opt-in member directory, and plugs into the website you already have.",
    jobs: [
      { title: "Annual dues", text: "Membership tiers (individual, family, student) with automatic renewal and reminder emails." },
      { title: "Cultural events", text: "Ticketed festivals and programs with member pricing and QR check-in." },
      { title: "Member directory", text: "An opt-in directory on your portal so members can find each other." },
      { title: "Moving from spreadsheets", text: "Import your roster from Excel, CSV or a Raklet export in minutes." },
    ],
    faqs: [
      FREE_FAQ,
      { q: "Do we need a new website?", a: "No. Embed the join, events and donate pages on your current website." },
      { q: "Who uses it today?", a: "Namaste Boston and The Purple Wings run their memberships and events on JanaGana." },
    ],
  },
  {
    slug: "youth-sports-clubs",
    name: "Youth sports clubs",
    title: "Registration, dues and fundraising software for youth sports clubs",
    description:
      "Collect season dues, run registrations and tournaments, and fundraise for your youth sports club in one free dashboard.",
    intro:
      "JanaGana helps volunteer-run youth sports clubs collect season dues, run tournament and event registrations, and fundraise, with every family's payments in one ledger.",
    jobs: [
      { title: "Season dues", text: "Membership tiers per season, with payment-failed and expiring views so the treasurer knows who to follow up with." },
      { title: "Tournaments and events", text: "Ticketed or free registrations with capacity limits and QR check-in." },
      { title: "Family accounts", text: "Group siblings into one household with one paying parent." },
      { title: "Fundraising", text: "Team fundraising pages that roll up to a club campaign goal." },
    ],
    faqs: [FREE_FAQ, { q: "Can parents pay by card?", a: "Yes. Payments go through Stripe Checkout straight to your club's own Stripe account." }],
  },
  {
    slug: "alumni-chapters",
    name: "Alumni chapters",
    title: "Membership and event software for alumni chapters",
    description:
      "Chapter dues, reunion and networking event tickets, and scholarship fundraising for alumni chapters. Free, with no platform fee.",
    intro:
      "JanaGana lets alumni chapters run dues, reunions and networking events, and scholarship fundraising from one dashboard with a built-in contacts CRM.",
    jobs: [
      { title: "Chapter dues", text: "Annual or lifetime membership tiers with automatic renewals." },
      { title: "Reunions and events", text: "Ticketing with member pricing and QR check-in." },
      { title: "Scholarship funds", text: "Campaign pages and peer-to-peer fundraising toward a shared goal." },
      { title: "Alumni CRM", text: "Tags, custom fields such as graduation year, and an activity timeline per alum." },
    ],
    faqs: [FREE_FAQ, { q: "Can we export our list to Mailchimp?", a: "Yes. Filter contacts by tag or membership status and export to CSV." }],
  },
  {
    slug: "ptos",
    name: "PTOs & PTAs",
    title: "Free membership, event and fundraising software for PTOs and PTAs",
    description:
      "Collect PTO memberships, sell event tickets and run school fundraisers, with receipts and one ledger for the treasurer. Free.",
    intro:
      "JanaGana gives PTOs and PTAs a free way to collect family memberships, sell tickets for school events, run fundraisers and give the treasurer one clean ledger with receipts.",
    jobs: [
      { title: "Family memberships", text: "One membership per household, renewed each school year." },
      { title: "School events", text: "Tickets for fun runs, dances and fairs with QR check-in." },
      { title: "Fundraisers", text: "Campaign and peer-to-peer pages for classrooms or grade levels." },
      { title: "Treasurer-friendly", text: "Every payment in one ledger with receipts and CSV export." },
    ],
    faqs: [FREE_FAQ, { q: "Can more than one volunteer run it?", a: "Yes. Admin seats are unlimited, with view-only access available." }],
  },
];

export function getAudience(slug: string) {
  return AUDIENCES.find((audience) => audience.slug === slug);
}
