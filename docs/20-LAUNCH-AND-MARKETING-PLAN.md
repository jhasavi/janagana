# JanaGana — Launch readiness and marketing plan

_Written 2026-11-13 from a review of `main` at 937c276, the live site and the v1.0 test report. It builds on [19-NEXT-STEPS-TOP-TIER-PLAN.md](./19-NEXT-STEPS-TOP-TIER-PLAN.md) and doesn't repeat its feature roadmap._

---

## 1. Verdict

The product is strong for its stage: membership, events, donations, P2P, sponsors, Stripe Connect and a member portal all exist, with real tenant-isolation tests. It is **not yet sellable to strangers**. The gaps are mostly **trust, configuration and business setup**, not features. Most can be closed in 2–3 weeks.

---

## 2. Launch blockers (must fix before taking a stranger's money)

| # | Gap | Evidence | Effort |
|---|---|---|---|
| B1 | **Production sends no email.** | `/api/health/ready` on prod reports `resend: missing`. So receipts, confirmations and magic-link portal sign-in can't be delivered. | S: set `RESEND_API_KEY` and `EMAIL_FROM` in Vercel, then verify the sending domain |
| B2 | **Renewal reminder cron doesn't run.** | Health reports `cronSecret: missing`. | S: set `CRON_SECRET` |
| B3 | **Nobody gets alerted when things break.** | Health reports `opsAlertWebhook: missing`. A `SENTRY_DSN` is set, but no Sentry SDK is installed, so nothing is tracked. | S: set `OPS_ALERT_WEBHOOK_URL`, add `@sentry/nextjs` |
| B4 | **No legal pages.** | `/privacy`, `/terms` and `/security` all return 404. Stripe Connect platforms, Google OAuth verification and every serious buyer expect them. You handle donor payment data and member PII. | S–M: Privacy Policy, Terms of Service, DPA, refund/cancellation policy, cookie notice. Have a lawyer review them (Termly or iubenda can draft) |
| B5 | **Lives on a personal subdomain.** | `janagana.namasteneedham.com` reads as a side project and splits SEO. | S: buy `janagana.com`, `.app` or `.org`. Move Clerk, Stripe, Resend and the canonical URL over |
| B6 | **v1.0 test is still NO-GO.** | `release-v1-test/report.md`: workflows A–G are unverified in the UI (org setup, member lifecycle, check-in, checkout/refund, emails, dashboard totals, member-vs-member isolation). | M: one signed-in pass with Stripe test cards and a real inbox |
| B7 | **Pricing story contradicts itself.** | The landing page says "Free plan for every organization". `isPro()` always returns true. Doc 19 proposes a $29 Pro tier. There is no `/pricing` page and no platform billing. | S: decide (see §4), publish `/pricing` |
| B8 | **Self-serve signup isn't verified in prod.** | The landing page links to `/sign-up`, but it is gated by `ENABLE_SELF_SERVE_ONBOARDING`. Confirm it's `true` in Vercel and that a brand-new Google account can create an org end-to-end. | S |
| B9 | **Business setup.** | Not in code: an LLC (or similar), a business bank account, and the Stripe platform account in the business name. Also a support inbox (support@), whether SaaS sales tax applies in your state (and Stripe Tax for Pro), and E&O/cyber insurance. | Owner tasks |

### Strongly recommended before public launch (not strict blockers)

- **Broadcast email + segments.** This is the #1 switch-blocker per doc 19 §2. Launching without it is OK if it's marketed as "coming soon".
- **Help center** (5–10 how-to articles plus a 90-second demo video) and a **status page** (Better Stack or Instatus, free tier).
- **Product analytics** (PostHog or Vercel Analytics) so you can measure signup → Stripe connected → first payment.
- **Sitemap** lists only `/` and `/sign-up`. Add `/pricing`, the legal pages and "switch from X" pages.
- **Two written case studies** from Namaste Boston and Purple Wings, with real numbers.

---

## 3. Who to sell to

**Ideal customer:** volunteer-run community organizations with 50–2,000 members and under ~$250k a year in revenue. Examples:

- South Asian / Nepali / Bhutanese cultural associations
- Temples and gurdwaras
- Youth sports and arts groups
- Alumni chapters
- PTOs and small nonprofits

The buyer is the treasurer or president, who usually runs things in spreadsheets, Google Forms, Venmo and one paid tool.

**The pitch in one line:** _"Members, dues, events and donations in one place: free, with no platform fee and no tricks for your donors."_

Proof points to lead with:

- No pre-filled donor tips (unlike Zeffy and Givebutter, which face TINA.org and AG scrutiny)
- No per-transaction platform fee (unlike Join It, Donorbox and MemberPlanet)
- Unlimited admins and contacts
- Import from Raklet and spreadsheets

---

## 4. How to make money: start with what needs no new code

| Order | Offer | Price | Code needed |
|---|---|---|---|
| 1 | **Free plan** (everything today) | $0 | None |
| 2 | **Done-for-you setup and migration** (import contacts, set up tiers/events, portal on their site, a 1-hour training call) | $199 / $499 / $999 by size | None. Sell it today with a Stripe Payment Link |
| 3 | **Opt-in donor contribution** (already live) | — | None. Start measuring the opt-in rate |
| 4 | **Pro** at $29/mo or $290/yr (broadcast email, custom domain, brand theming, reports, year-end statements) | $29 | Platform billing plus the features. Ship once broadcast email exists |
| 5 | **Network** for federations and chapters | $149/mo+ | Later |

Selling setup services first brings in revenue now, gets you onto customer calls, and tells you which Pro features people actually pay for.

---

## 5. Go-to-market channels, ranked by effort-to-return for a solo founder

1. **Warm network (weeks 1–4).** Personally ask 30 organizations you or the pilots know: Namaste Needham/Boston contacts, temple boards, cultural associations around Boston. Goal: 10 free orgs live, 3 paid setups, 2 case studies.
2. **Facebook and WhatsApp groups** where community-org leaders already gather (Indian/Nepali association groups, nonprofit treasurer groups, PTO groups). Be helpful, not spammy; share the "fee calculator" angle.
3. **Free directory listings:** Capterra, G2, GetApp, Software Advice, TechSoup, Product Hunt, AlternativeTo (listed as an alternative to Zeffy, Join It, WildApricot and Raklet).
4. **Comparison SEO pages:** `/vs/zeffy`, `/vs/join-it`, `/vs/wildapricot`, `/switch-from-raklet`. These capture high-intent searches.
5. **LinkedIn founder posts:** the build-in-public story of an immigrant founder building free software for community organizations. This works on LinkedIn.
6. **Reddit:** r/nonprofit, r/smallbusiness. Answer questions; don't advertise.
7. **Referral program (already built):** give orgs a reason to refer peers, such as a free migration credit.
8. **Partnerships:** umbrella federations (one yes brings many chapters), and fiscal sponsors.

**Metrics to track weekly:** signups → Stripe connected → first payment received → active after 30 days; setup services sold; donor-contribution opt-in rate.

---

## 6. Marketing automation: what Claude can and cannot do

### What was verified (2026-11-13)

Your Chrome is already signed in to **X, LinkedIn, Facebook and Instagram**. Claude in Chrome can post from those sessions, so **no new IDs or logins are needed for your personal profiles**.

### The rules that still apply

- **Every public post needs your explicit OK in chat.** Auto mode doesn't change that. The practical way: approve a whole batch at once ("post these 5 as written"), and Claude publishes exactly those.
- **Platform terms risk.** LinkedIn's User Agreement prohibits bots and automated activity. X and Meta also restrict non-API automation. Light, human-paced posting from the browser (a few posts a week, each one approved) is low-risk. Bulk auto-posting, auto-commenting or auto-DMing could get **your personal accounts restricted**. Claude won't do mass DMs or auto-engagement.
- **Brand accounts:**
  - A **LinkedIn Company Page** and a **Facebook Page** can be created from your existing personal logins, with no new ID.
  - **Instagram** can add a second "JanaGana" profile under your existing login.
  - **X** needs a separate account for a brand handle. Otherwise, post from your personal handle.

### Two ways to run it

| | A. Approve-then-post via Chrome (works today) | B. Scheduler via Postiz or Buffer (fully hands-off) |
|---|---|---|
| Setup | None | Connect each account once via OAuth: your existing logins, no new ID. A free tier is available |
| Posting | Claude posts after you approve each batch | Posts go out on schedule after a one-time approval of the queue |
| ToS risk | Low at human pace | Lowest (official APIs) |
| Instagram images | Claude uploads images it generates or that you provide | Native |

**Recommendation:** start with **A** this week. Move to **B** when you post more than ~5 times a week, or want posts to go out while your Mac is off.

### The weekly loop Claude can run

1. **Monday (scheduled task):** draft the week's posts (3 LinkedIn, 3 X, 2 Facebook/Instagram) from the content pillars below. Save them to `marketing/queue/YYYY-WW.md` with an image brief for each.
2. **You:** read the file, edit it, and reply "approved".
3. **Claude:** publishes via Chrome (or loads them into Postiz), then logs the links back to the file.
4. **Friday:** pull basic engagement numbers from each post page and suggest what to repeat.

**Content pillars:**

- Founder story / build in public
- "Hidden fees in nonprofit software" education (fee calculator, honest-tip angle)
- Feature demos (a 30-second screen recording each; Claude can make GIFs)
- Pilot stories (Namaste Boston, Purple Wings)
- Tips for treasurers and organizers

### Other things Claude can automate

- **Outreach emails:** your Outlook connection can draft personalized emails to a list of community orgs. You review, and nothing is sent without your yes.
- **SEO pages:** write and ship `/vs/*` and `/switch-from-*` pages, plus `/pricing` and the legal page scaffolds, in this repo.
- **Directory listings:** fill in the Capterra, G2 and AlternativeTo forms in Chrome. You approve each submit.
- **Lead lists:** research community organizations by city or diaspora from public directories.
- **Monthly report:** signups, payments and opt-in rate from the database.

---

## 7. Next 30 days

| Week | Product | Marketing |
|---|---|---|
| 1 | B1–B3 env fixes, B8 check, buy the domain | Create LinkedIn and Facebook Pages; first 3 founder posts |
| 2 | Legal pages, `/pricing`, Sentry, status page | Directory listings; warm outreach to 30 orgs |
| 3 | Domain cutover; v1.0 signed-in test pass (B6) | Two case studies; `/vs/zeffy` and `/vs/join-it` pages |
| 4 | Start broadcast email (Pro foundation) | Product Hunt launch; turn on the weekly content loop |
