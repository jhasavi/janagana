import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/page-shell";
import { LEGAL_LAST_UPDATED } from "@/lib/marketing";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when your organization uses JanaGana.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated={LEGAL_LAST_UPDATED}>
      <p>
        These terms govern use of JanaGana by organizations and their administrators (&quot;you&quot;). By creating
        an account you agree to them.
      </p>
      <h2>The service</h2>
      <p>
        JanaGana provides software for managing memberships, events, donations, and contacts. We may improve,
        change, or add features, and will give reasonable notice of changes that remove functionality you rely on.
      </p>
      <h2>Your account</h2>
      <ul>
        <li>You must provide accurate information and keep sign-in credentials secure.</li>
        <li>You are responsible for activity by administrators you invite.</li>
        <li>You must have authority to bind your organization.</li>
      </ul>
      <h2>Payments</h2>
      <p>
        Online payments are processed by Stripe through a Stripe Connect account in your organization&apos;s name.
        You agree to Stripe&apos;s terms. Card processing fees are charged by Stripe at its published rates.
        Donors may be offered an optional, clearly labeled contribution to JanaGana; it is never pre-selected.
        Payouts, refunds, disputes, and chargebacks are handled through Stripe, and you are responsible for
        disputes on your own payments.
      </p>
      <h2>Fees and plans</h2>
      <p>
        The core service is free. Paid plans or services, if you choose them, are described on our{" "}
        <a className="underline" href="/pricing">pricing page</a> and are billed as stated there.
      </p>
      <h2>Your data</h2>
      <p>
        You own the data you put into JanaGana. You give us permission to process it to run the service. You can
        export your data at any time. You are responsible for having a lawful basis to collect and use your
        members&apos; and donors&apos; information, including any consent needed for email you send.
      </p>
      <h2>Acceptable use</h2>
      <ul>
        <li>No unlawful, fraudulent, or deceptive use, including misleading donors about how funds are used.</li>
        <li>No sending spam or unlawful marketing.</li>
        <li>No attempts to break, probe, or overload the service, or to access other organizations&apos; data.</li>
      </ul>
      <p>Tax-deductibility and charitable-solicitation compliance in your jurisdiction are your responsibility.</p>
      <h2>Availability</h2>
      <p>We work to keep JanaGana available but do not guarantee uninterrupted service.</p>
      <h2>Termination</h2>
      <p>
        You can stop using JanaGana at any time. We may suspend accounts that violate these terms or put the
        service or others at risk. After termination you can request an export of your data.
      </p>
      <h2>Disclaimers and liability</h2>
      <p>
        The service is provided &quot;as is.&quot; To the extent permitted by law, JanaGana is not liable for
        indirect or consequential damages, and its total liability is limited to the amount you paid JanaGana in
        the 12 months before the claim.
      </p>
      <h2>Changes to these terms</h2>
      <p>We will update the date above when terms change and notify administrators of material changes.</p>
    </LegalPage>
  );
}
