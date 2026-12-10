import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/page-shell";
import { LEGAL_LAST_UPDATED } from "@/lib/marketing";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How JanaGana collects, uses, and protects information for organizations, members, and donors.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated={LEGAL_LAST_UPDATED}>
      <p>
        JanaGana provides membership, event, donation, and contact-management software to community organizations
        (&quot;Organizations&quot;). This policy explains what information we handle and why.
      </p>
      <h2>Who is responsible for your data</h2>
      <p>
        For member, donor, and event-registration data entered into an Organization&apos;s JanaGana workspace, the
        Organization decides what is collected and how it is used; JanaGana processes that data on the
        Organization&apos;s behalf. For Organization administrator accounts and visitors to our own website,
        JanaGana is responsible for the data.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Account information:</strong> name, email, and sign-in details for administrators and members, handled through our authentication provider.</li>
        <li><strong>Organization data:</strong> contacts, memberships, event registrations, donations, notes, and custom fields that an Organization enters or that members submit through its pages.</li>
        <li><strong>Payment information:</strong> card details are collected and stored by Stripe, not by JanaGana. We keep payment records such as amount, date, status, and receipt number.</li>
        <li><strong>Usage and technical data:</strong> pages visited, device and browser type, IP address, and error logs, used to run and secure the service.</li>
      </ul>
      <h2>How we use information</h2>
      <ul>
        <li>To provide the service: registrations, payments, receipts, renewals, reminders, and member sign-in.</li>
        <li>To send transactional email such as receipts, confirmations, and sign-in links.</li>
        <li>To secure the service, prevent fraud, and fix errors.</li>
        <li>To meet legal obligations.</li>
      </ul>
      <p>We do not sell personal information, and we do not use Organization or donor data for advertising.</p>
      <h2>Service providers</h2>
      <p>
        We use trusted providers to run JanaGana, including Stripe (payments), Clerk (authentication), Resend
        (email delivery), Neon (database), Vercel (hosting), and Sentry (error monitoring). They process data only to
        provide their services to us.
      </p>
      <h2>Member directory and visibility</h2>
      <p>
        An Organization&apos;s public member directory is off unless the Organization turns it on, and each
        contact must also opt in. It shows only name, type, and tags, never email or phone.
      </p>
      <h2>Retention and deletion</h2>
      <p>
        We keep data while an Organization&apos;s account is active. Payment and receipt records may be retained as
        required for accounting and tax purposes. Organizations can export their data, and can ask us to delete
        their workspace. Individuals should contact the Organization they gave their information to; we will help
        the Organization honor access and deletion requests.
      </p>
      <h2>Security</h2>
      <p>See our <a className="underline" href="/security">Security</a> page for how we protect data.</p>
      <h2>Children</h2>
      <p>JanaGana is not directed to children under 13, and we do not knowingly collect their information.</p>
      <h2>Changes</h2>
      <p>We will update the date above when this policy changes and, for material changes, notify Organization administrators.</p>
    </LegalPage>
  );
}
