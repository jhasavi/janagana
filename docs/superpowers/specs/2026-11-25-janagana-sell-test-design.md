# JanaGana 30-day sell test: design

_2026-11-25. Decision: run a time-boxed test to find out whether strangers will pay for JanaGana, with the kill line set in advance. Chosen over "kill now" and "sell the asset"._

## Intent and why

JanaGana is built (about 28k lines, members, dues, events, donations, Stripe Connect, portal), but nobody outside the two pilots (Namaste Boston, Purple Wings) has asked for it, tried it or paid. The question is no longer "can we build it" but "does anyone want it". This test answers that cheaply and ends in a decision either way.

## Constraints

- **Time:** 5 hours a week, 20 hours total, 2026-11-26 to 2026-12-25.
- **Solo:** the owner does outreach and calls. Claude drafts, researches and fixes.
- **Nothing public or sent without the owner's explicit yes** (emails, posts, form submits).

## Goals

1. Get the product into a state where a stranger's first experience works.
2. Put it in front of about 30 community organizations.
3. Sell paid setup ($199 / $499) as the first revenue test.
4. Reach a keep-or-kill decision on 2026-12-25 using the criteria below.

## Non-goals

- No new features. No Pro tier, broadcast email, volunteer module or reporting dashboard.
- No new domain, no `/vs/*` SEO pages, no directory listings, no weekly content loop, no Postiz or Buffer setup.
- No sale of the asset (Acquire.com or Flippa) until after this test.

## Anti-goals

- Spending the 20 hours on polish and ending the month with no conversations.
- Treating a polite "looks nice" from a friend as demand.

## Plan (about 5 hours a week)

| Week | Work | Done when |
|---|---|---|
| 1 (Nov 26 – Dec 2) | Set prod env in Vercel: `RESEND_API_KEY`, `EMAIL_FROM`, `CRON_SECRET`, `OPS_ALERT_WEBHOOK_URL`, and verify `/api/health/ready` is all green. Confirm self-serve signup works for a brand-new account. Review and deploy the already-written `/privacy`, `/terms`, `/security` and `/pricing` pages. One signed-in pass of the core flow (join, pay with a Stripe test card, receipt email arrives). Create a Stripe Payment Link for setup. Claude builds the target list of 30 orgs and a one-paragraph pitch. | Health check green, one test payment and email verified, list and pitch approved by the owner |
| 2 (Dec 3 – 9) | Owner sends personalized outreach to the first 15 orgs (Claude drafts each; owner approves each send). Book demos. | 15 contacted |
| 3 (Dec 10 – 16) | Outreach to the remaining 15. Run demo calls. Offer a free trial plus paid setup. Follow up on week 2 sends. | 30 contacted, demos done |
| 4 (Dec 17 – 25) | Final follow-ups, onboard any trial orgs, tally results, decide. | Decision written down |

## Success and kill criteria (the owner confirms these before work starts)

Counted on 2026-12-25, from the 30 contacted orgs:

- **Keep going:** at least 3 orgs agree to a live trial **and** at least 1 pays for setup (or takes real payments through JanaGana).
- **Kill:** 0 paid setups **and** fewer than 3 trials.
- **Middle (anything between):** one more 30-day cycle, once, with a changed pitch or audience. No second extension.

If killed: keep the pilots running on the current build, stop development, and optionally list the asset for sale.

## Approaches considered

- **A. Kill now.** Frees the hours but throws away an unmarket-tested product. Not chosen.
- **B. 30-day sell test with kill criteria.** Chosen by the owner. Cheap, no new code, ends in a real answer.
- **C. Sell the asset now.** Pre-revenue, no-customer SaaS prices low. Kept as the fallback after B.

## Open items for the builder (Claude) to settle

- The exact 30 target orgs and where the list comes from (owner's network first, then public directories).
- Whether the existing uncommitted legal and pricing pages need edits before deploy.
- Which env fixes need the owner's own login (Vercel, Resend domain DNS, Stripe) and so can't be done by Claude.
