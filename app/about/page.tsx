import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { PageShell } from "@/components/marketing/page-shell";
import { SUPPORT_EMAIL, pageMetadata } from "@/lib/marketing";

export const metadata = pageMetadata({
  title: "About JanaGana",
  description:
    "Why JanaGana exists: free membership, event and donation software for volunteer-run community organizations, built alongside Namaste Boston.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-6 py-14">
        <p className="jg-eyebrow">About</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">About JanaGana</h1>
        <div className="mt-6 space-y-4 leading-7 text-muted-foreground">
          <p>
            JanaGana is free membership, event and donation software with a built-in CRM for volunteer-run community
            organizations. The name comes from the Sanskrit for &quot;the people&quot;.
          </p>
          <p>
            It started with a simple problem: community associations were paying monthly fees and per-transaction
            platform fees to juggle three tools, one for members, one for events and one for donations, run by volunteer
            treasurers in their spare time. JanaGana puts all of it on one CRM and one payments ledger, plugs into the
            website an organization already has, and sends payments straight to the organization&apos;s own Stripe account.
          </p>
          <p>
            Today Namaste Boston and The Purple Wings run their memberships and events on JanaGana.
          </p>
          <h2 className="pt-4 text-xl font-bold text-foreground">How we stay honest</h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>No JanaGana platform fee on dues, tickets or donations.</li>
            <li>No pre-selected donor tips.</li>
            <li>Your data exports to CSV at any time.</li>
          </ul>
          {SUPPORT_EMAIL ? (
            <p>
              Get in touch at <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
          ) : null}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href="/sign-up" size="lg">Start free</ButtonLink>
          <Link href="/faq" className="text-sm font-semibold text-primary hover:underline">Read the FAQ</Link>
        </div>
      </article>
    </PageShell>
  );
}
