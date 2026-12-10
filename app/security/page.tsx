import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/page-shell";
import { LEGAL_LAST_UPDATED } from "@/lib/marketing";

export const metadata: Metadata = {
  title: "Security",
  description: "How JanaGana protects organization, member, and donor data.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <LegalPage title="Security" updated={LEGAL_LAST_UPDATED}>
      <p>Organizations trust us with member and donor information. This is how we protect it.</p>
      <h2>Payments</h2>
      <ul>
        <li>Card data goes directly to Stripe and never touches JanaGana servers.</li>
        <li>Each organization is paid through its own Stripe Connect account.</li>
        <li>Stripe webhooks are signature-verified and processed idempotently.</li>
      </ul>
      <h2>Data isolation</h2>
      <ul>
        <li>Every organization&apos;s data is separated by tenant, and access is checked on each request.</li>
        <li>Automated tests cover tenant isolation.</li>
        <li>Role-based access: view-only members cannot change data.</li>
      </ul>
      <h2>Access and sign-in</h2>
      <ul>
        <li>Authentication is handled by Clerk, with support for Google sign-in.</li>
        <li>Members sign in to their portal with one-time email links.</li>
        <li>Membership card QR codes use opaque tokens, not member IDs, and are generated locally.</li>
      </ul>
      <h2>Platform</h2>
      <ul>
        <li>Traffic is encrypted in transit (HTTPS).</li>
        <li>Hosted on Vercel with a managed Postgres database (Neon).</li>
        <li>An audit log records administrative actions.</li>
        <li>CSV exports guard against spreadsheet formula injection.</li>
        <li>Health checks and error monitoring alert us to failures.</li>
      </ul>
      <h2>Reporting a vulnerability</h2>
      <p>
        If you find a security issue, please tell us privately and give us reasonable time to fix it before
        disclosing it publicly.
      </p>
    </LegalPage>
  );
}
