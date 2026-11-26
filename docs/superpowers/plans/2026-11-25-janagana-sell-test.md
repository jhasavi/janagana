# JanaGana 30-Day Sell Test Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make JanaGana safe for a stranger to try, put it in front of 30 community organizations, sell paid setup, and reach a keep-or-kill decision on 2026-12-25.

**Architecture:** Almost no new code. Ship the launch-readiness changes already written in the working tree, fix production configuration, then run outreach from tracked documents under `docs/superpowers/sell-test/`. Claude drafts and researches; the owner holds every login, every send and every money-moving step.

**Tech Stack:** Next.js app on Vercel, Prisma, Clerk, Stripe Connect, Resend, `tsx` verification scripts, Outlook connector (drafts only).

**Spec:** `docs/superpowers/specs/2026-11-25-janagana-sell-test-design.md`

## Global Constraints

- Budget is 5 owner hours a week, 20 hours total, 2026-11-26 to 2026-12-25.
- No new features: no Pro tier, broadcast email, volunteer module, reporting, new domain, `/vs/*` pages, directory listings, content loop or Postiz.
- Nothing is sent, posted, submitted or paid without the owner's explicit yes in chat. Claude only creates Outlook **drafts**.
- Claude never enters passwords, API keys or Stripe/Vercel/Resend secrets. The owner sets them.
- Setup prices are $199 (Starter) and $499 (Standard); $999 stays listed but is not pushed.
- Kill criteria (counted 2026-12-25 from the 30 orgs): keep if at least 3 live trials **and** at least 1 paid setup or real payment through JanaGana; kill if 0 paid **and** fewer than 3 trials; otherwise one more 30-day cycle, once.

## Review Focus

- Resend sending domain not verified: emails send but land in spam or bounce. Expect `resend: configured` in health to be necessary but not sufficient; a real inbox must receive the receipt.
- Prod uses live Stripe keys, so Stripe test cards fail there. The test payment must run locally or on a preview with test keys; the prod check is one real small charge, refunded, and needs the owner's yes.
- A brand-new account that completes `/sign-up` but hasn't connected Stripe: the org should show a clear next step, not a broken dashboard.
- `SUPPORT_EMAIL` is null when `NEXT_PUBLIC_SUPPORT_EMAIL` is unset, so legal pages and the pricing CTA show no contact. Must be set before deploy.
- Cold outreach to strangers must carry a real sender identity and a one-line opt-out. Never email anyone who has said no.

---

### Task 1: Ship the pending launch-readiness changes

**Files:**
- Modify (already edited, uncommitted): `app/error.tsx`, `app/global-error.tsx`, `app/sitemap.ts`, `components/marketing/marketing-nav.tsx`, `lib/marketing.ts`, `middleware.ts`, `package.json`, `package-lock.json`
- Create (already written, untracked): `app/pricing/page.tsx`, `app/privacy/page.tsx`, `app/security/page.tsx`, `app/terms/page.tsx`, `components/marketing/page-shell.tsx`, `instrumentation.ts`, `instrumentation-client.ts`, `docs/20-LAUNCH-AND-MARKETING-PLAN.md`, `docs/superpowers/**`

**Interfaces:**
- Produces: public routes `/pricing`, `/privacy`, `/terms`, `/security` reachable logged-out; Sentry initialised when `SENTRY_DSN` / `NEXT_PUBLIC_SENTRY_DSN` is set. Task 2 depends on these being deployed.

- [ ] **Step 1: Run `npm run typecheck`, `npm run lint`, `npm run build`.** Expected: all exit 0. Fix only failures caused by the pending changes.
- [ ] **Step 2: Run `npm run gate:quick`.** Expected: passes. If a pre-existing test fails, record it in `docs/superpowers/sell-test/results.md` and do not widen scope.
- [ ] **Step 3: Read the four legal/pricing pages against the pricing in Global Constraints.** `app/pricing/page.tsx` already lists $199 / $499 / $999 and "no platform fee"; confirm `/privacy` and `/terms` don't promise anything the product doesn't do (donor tips, refunds, data retention). Owner reviews the wording since a lawyer has not.
- [ ] **Step 4: Commit.** `git add` the files above and commit `Add pricing and legal pages, Sentry instrumentation and launch plan`. Push to `main` only on the owner's yes; Vercel deploys from it.

### Task 2: Fix production configuration (owner sets, Claude verifies)

**Files:**
- Modify: Vercel project env (owner), Resend domain DNS (owner). No repo files.
- Create: `docs/superpowers/sell-test/results.md` (running log, one dated line per check)

**Interfaces:**
- Consumes: Task 1 deployed.
- Produces: `/api/health/ready` returning `resend`, `cronSecret`, `opsAlertWebhook` all `"configured"`.

- [ ] **Step 1: Owner sets in Vercel (Production):** `RESEND_API_KEY`, `EMAIL_FROM`, `CRON_SECRET`, `OPS_ALERT_WEBHOOK_URL`, `SENTRY_DSN`, `NEXT_PUBLIC_SENTRY_DSN`, `NEXT_PUBLIC_SUPPORT_EMAIL`, and confirms `ENABLE_SELF_SERVE_ONBOARDING=true`. Claude lists exactly which are still missing by running `npm run verify:production-env -- --strict` locally against the pulled prod env and reading its output.
- [ ] **Step 2: Owner verifies the Resend sending domain** (DNS records) and redeploys.
- [ ] **Step 3: Verify.** Run `curl -s https://janagana.namasteneedham.com/api/health/ready`. Expected: JSON with `"ok":true`, `"resend":"configured"`, `"cronSecret":"configured"`, `"opsAlertWebhook":"configured"`.
- [ ] **Step 4: Verify the new pages.** `curl -s -o /dev/null -w "%{http_code}" https://janagana.namasteneedham.com/pricing` (and `/privacy`, `/terms`, `/security`). Expected: `200` each.
- [ ] **Step 5: Log results** in `docs/superpowers/sell-test/results.md` with the date.

### Task 3: One signed-in pass of the core flow, including a stranger signup

**Files:**
- Modify: `release-v1-test/report.md` (update the workflow rows A–G that this pass settles)
- Modify: `docs/superpowers/sell-test/results.md`

**Interfaces:**
- Consumes: Task 2 health green.
- Produces: a go/no-go line for "safe to let a stranger try it".

- [ ] **Step 1: New-account signup on prod.** Owner signs up with a fresh Google account at `/sign-up`, creates an org, and reaches the dashboard setup checklist. Claude drives the browser only with the owner watching and stops before any submit the owner hasn't approved. Expected: org is created, checklist shows "connect Stripe" as the next step, no error page.
- [ ] **Step 2: Payment flow with Stripe test cards** locally or on a preview with test keys (not prod): join a tier, buy an event ticket, donate. Expected: payment rows in `/dashboard/payments`, receipt email delivered to a real inbox (check spam too).
- [ ] **Step 3: Prod live-charge check, owner's explicit yes required.** One real $1 donation to a pilot tenant, confirm receipt email, then refund it from `/dashboard/payments`. Skip this step if the owner declines, and record that it was skipped.
- [ ] **Step 4: Run `npm run verify:pilot-demo -- --base-url=https://janagana.namasteneedham.com`.** Expected: exits 0.
- [ ] **Step 5: Record go/no-go** in `results.md`. If no-go, list the blocking defects and fix only those before Week 2 outreach starts.

### Task 4: Setup offer, target list and pitch

**Files:**
- Create: `docs/superpowers/sell-test/targets.md` (table: org, city, type, contact name, source, status, last touch)
- Create: `docs/superpowers/sell-test/pitch.md` (one-paragraph pitch, trial offer, setup prices, opt-out line)
- Create: `docs/superpowers/sell-test/tracker.md` (weekly counts: contacted, replied, demo, trial, paid)

**Interfaces:**
- Produces: `targets.md` with exactly 30 rows; `pitch.md` containing the Stripe Payment Link URLs for $199 and $499.

- [ ] **Step 1: Owner creates two Stripe Payment Links** (Starter $199, Standard $499) in the business Stripe account and pastes the URLs into chat. Claude never creates or edits Stripe objects.
- [ ] **Step 2: Owner lists the orgs they already know** (temples, cultural associations, youth groups, alumni chapters, PTOs near Boston). Claude fills the rest from public directories until there are 30, recording each source in `targets.md`.
- [ ] **Step 3: Write `pitch.md`.** The pitch states the one-line promise from the launch plan: "Members, dues, events and donations in one place: free, with no platform fee and no tricks for your donors." It offers a free trial plus paid setup, and includes a sender name, a physical or business address, and a one-line opt-out.
- [ ] **Step 4: Owner approves the pitch and the list** before any outreach.

### Task 5: Outreach, demos and follow-up (Weeks 2–4)

**Files:**
- Modify: `docs/superpowers/sell-test/targets.md`, `docs/superpowers/sell-test/tracker.md`

**Interfaces:**
- Consumes: approved `pitch.md` and `targets.md`.
- Produces: weekly counts in `tracker.md`.

- [ ] **Step 1: Week 2.** For each of the first 15 targets, Claude creates a personalized Outlook **draft** from `pitch.md`. The owner reads each, sends it themselves or says "send", and Claude updates `targets.md` status to `contacted`.
- [ ] **Step 2: Week 3.** Same for the remaining 15, plus follow-up drafts for week 2 sends with no reply after 5 days. Owner runs demo calls; Claude prepares a one-page demo script per org.
- [ ] **Step 3: Onboard trials.** For each org that says yes, create the tenant, import their spreadsheet and set up tiers, logging hours spent in `tracker.md`. Hours beyond the 5-a-week budget are flagged to the owner, not silently absorbed.
- [ ] **Step 4: Week 4.** Final follow-ups, then update `tracker.md` totals.

### Task 6: Tally and decide

**Files:**
- Create: `docs/superpowers/sell-test/decision-2026-12-25.md`

**Interfaces:**
- Consumes: `tracker.md` totals.

- [ ] **Step 1: Count** contacted, demos, live trials, paid setups, and real payments through JanaGana from `tracker.md` and the prod database.
- [ ] **Step 2: Apply the kill criteria** in Global Constraints and write the result (keep, kill or one more cycle) with the numbers and the three most useful things people said.
- [ ] **Step 3: If kill:** record that the pilots keep running on the current build and that development stops. If keep: record the single next priority, taken from what trial orgs asked for, not from the old roadmap.

---

## Self-Review

- Spec coverage: env fixes, signup check, legal and pricing deploy, test pass, Payment Link, target list and pitch (Tasks 1–4); outreach and demos (Task 5); decision (Task 6). Non-goals are in Global Constraints. No gaps.
- Review Focus: each line maps to a step: Resend inbox check (Task 2 step 2, Task 3 step 2), live vs test Stripe (Task 3 steps 2–3), signup without Stripe (Task 3 step 1), null support email (Task 2 step 1), opt-out and sender identity (Task 4 step 3).
- Naming: file names under `docs/superpowers/sell-test/` are consistent across tasks.
