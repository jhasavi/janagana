// Comparison page data for /vs/[competitor].
// Competitor facts come from their public websites. Re-check before changing COMPETITOR_FACTS_CHECKED,
// and keep claims qualitative unless a number has been verified on their own pricing page.
export const COMPETITOR_FACTS_CHECKED = "October 2026";

export type Comparison = {
  slug: string;
  name: string;
  website: string;
  /** One-line answer that opens the page (the sentence answer engines quote). */
  summary: string;
  theyFocusOn: string;
  pickThemIf: string[];
  pickJanaGanaIf: string[];
  rows: { label: string; them: string; janagana: string }[];
  switching: string;
};

const JG_FEES = "No JanaGana platform fee; Stripe card processing billed to your own Stripe account";

export const COMPARISONS: Comparison[] = [
  {
    slug: "zeffy",
    name: "Zeffy",
    website: "https://www.zeffy.com",
    summary:
      "Zeffy is a free fundraising platform for nonprofits funded by donor tips. JanaGana is a free membership, events and donations platform with a built-in CRM, run through your own Stripe account and with no pre-selected tips.",
    theyFocusOn: "Free fundraising tools for registered nonprofits: donation forms, ticketing, raffles and auctions",
    pickThemIf: [
      "Your main need is fundraising, especially raffles or auctions",
      "You want processing costs covered by donor tips rather than paying card fees",
    ],
    pickJanaGanaIf: [
      "Memberships and renewals are central to your organization",
      "You want payments in your own Stripe account and one ledger for dues, events and donations",
      "You'd rather not have donor tips pre-selected at checkout",
      "You are a member-based business or club, not only a registered nonprofit",
    ],
    rows: [
      { label: "Price", them: "Free; funded by optional donor contributions at checkout", janagana: "Free; optional donor contribution is never pre-selected" },
      { label: "Fees", them: "Platform covers processing; donors are asked to tip", janagana: JG_FEES },
      { label: "Memberships & auto-renewal", them: "Membership forms", janagana: "Tiers, Stripe subscriptions, renewals desk, automated reminders" },
      { label: "Built-in CRM", them: "Donor and contact records", janagana: "Contacts CRM with tags, custom fields and a per-person activity timeline" },
      { label: "Where the money goes", them: "Processed through Zeffy", janagana: "Directly to your own Stripe account" },
      { label: "Raffles & auctions", them: "Yes", janagana: "Not offered" },
    ],
    switching:
      "Export your contacts and donors from Zeffy as a CSV and import them on JanaGana's import page. Recreate membership tiers and your next event, then connect Stripe. Paid setup packages can do this for you.",
  },
  {
    slug: "join-it",
    name: "Join It",
    website: "https://joinit.com",
    summary:
      "Join It is paid membership management software with plans from $29/month plus a service fee on online payments. JanaGana covers memberships, events and donations free, with no JanaGana platform fee, and embeds in your existing website.",
    theyFocusOn: "Membership management for clubs and associations, with hosted member pages",
    pickThemIf: [
      "You want a hosted member website built inside the membership tool",
      "You are already set up there and happy with the cost",
    ],
    pickJanaGanaIf: [
      "You want to avoid a monthly subscription and a per-payment platform fee",
      "You also run ticketed events and donation campaigns and want them in one ledger",
      "You want to keep your current website and embed join, event and donate pages",
    ],
    rows: [
      { label: "Price", them: "Plans from $29/month", janagana: "Free" },
      { label: "Fees", them: "Service fee on online payments, plus processing", janagana: JG_FEES },
      { label: "Memberships & auto-renewal", them: "Yes", janagana: "Yes: Stripe subscriptions, renewals desk, automated reminders" },
      { label: "Events & QR check-in", them: "Yes", janagana: "Yes: ticketing through Stripe Checkout and QR check-in" },
      { label: "Donations & peer-to-peer", them: "Not the main focus", janagana: "One-time, recurring and peer-to-peer campaigns" },
      { label: "Website", them: "Hosted member pages", janagana: "Embeds into the website you already have" },
    ],
    switching:
      "Export your member list from Join It as a CSV and import it on JanaGana's import page; each record is tagged with its source. Set up your tiers to match, then invite members to renew through the portal.",
  },
  {
    slug: "wildapricot",
    name: "WildApricot",
    website: "https://www.wildapricot.com",
    summary:
      "WildApricot is an established paid membership management system with a built-in website builder, priced by contact count. JanaGana is a free alternative for smaller volunteer-run organizations that already have a website.",
    theyFocusOn: "All-in-one membership management with a website builder, for associations of many sizes",
    pickThemIf: [
      "You want the membership tool to host your whole website",
      "You need a mature product with a large ecosystem of integrations",
    ],
    pickJanaGanaIf: [
      "You are a small, volunteer-run organization and the monthly price is hard to justify",
      "You already have a website and only need join, event and donate pages on it",
      "You want donations and peer-to-peer fundraising in the same ledger as dues",
    ],
    rows: [
      { label: "Price", them: "Paid plans, priced by number of contacts", janagana: "Free" },
      { label: "Fees", them: "Subscription plus payment processing", janagana: JG_FEES },
      { label: "Memberships & auto-renewal", them: "Yes", janagana: "Yes" },
      { label: "Events & ticketing", them: "Yes", janagana: "Yes, with QR check-in" },
      { label: "Website", them: "Built-in website builder", janagana: "Embeds into the website you already have" },
      { label: "Setup help", them: "Self-serve and partners", janagana: "Self-serve, or one-time setup from $199" },
    ],
    switching:
      "Export contacts and members from WildApricot to CSV and import them into JanaGana. The $999 full-migration package covers history and a team walkthrough.",
  },
  {
    slug: "raklet",
    name: "Raklet",
    website: "https://raklet.com",
    summary:
      "Raklet is membership and community software for associations and clubs, with hosted community pages. JanaGana is a free alternative that imports Raklet exports directly and keeps your existing website.",
    theyFocusOn: "Membership and community management for associations and clubs, with hosted member websites",
    pickThemIf: ["You want an online community space and member website hosted in one tool"],
    pickJanaGanaIf: [
      "You want to move off a paid plan without losing your member list",
      "You want memberships, events and donations on one CRM and one payments ledger",
      "You want to keep your own website",
    ],
    rows: [
      { label: "Price", them: "Paid plans", janagana: "Free" },
      { label: "Fees", them: "Subscription plus payment processing", janagana: JG_FEES },
      { label: "Importing your data", them: "Exports to CSV", janagana: "Reads Raklet exports directly and tags each imported record" },
      { label: "Website", them: "Hosted member websites", janagana: "Embeds into the website you already have" },
    ],
    switching:
      "Download your Raklet export and upload it on JanaGana's import page. JanaGana recognises the Raklet format, and you can filter for 'Raklet import' afterwards to review what came across. Membership columns are kept on each contact for you to assign tiers.",
  },
  {
    slug: "givebutter",
    name: "Givebutter",
    website: "https://givebutter.com",
    summary:
      "Givebutter is a fundraising platform for nonprofits, funded largely by optional donor tips. JanaGana adds memberships and renewals to donations and events, with no pre-selected tips and payments in your own Stripe account.",
    theyFocusOn: "Fundraising campaigns, peer-to-peer fundraising and donor management for nonprofits",
    pickThemIf: [
      "Large fundraising campaigns are your main activity",
      "You want fundraising-specific features like auctions and text-to-give",
    ],
    pickJanaGanaIf: [
      "Membership dues and renewals matter as much as donations",
      "You want no pre-selected donor tips",
      "You want one ledger for dues, events and donations",
    ],
    rows: [
      { label: "Price", them: "Free plan funded by optional donor tips", janagana: "Free; optional donor contribution is never pre-selected" },
      { label: "Memberships & auto-renewal", them: "Limited", janagana: "Tiers, Stripe subscriptions, renewals desk, reminders" },
      { label: "Peer-to-peer fundraising", them: "Yes", janagana: "Yes" },
      { label: "Events & QR check-in", them: "Yes", janagana: "Yes" },
      { label: "Where the money goes", them: "Processed through Givebutter", janagana: "Directly to your own Stripe account" },
    ],
    switching:
      "Export donors and contacts from Givebutter as a CSV and import them on JanaGana's import page, then set up your campaigns and membership tiers.",
  },
];

export function getComparison(slug: string) {
  return COMPARISONS.find((comparison) => comparison.slug === slug);
}
