import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/marketing/faq-list";
import { PageShell } from "@/components/marketing/page-shell";
import { COMPARISONS } from "@/lib/comparisons";
import { FAQS } from "@/lib/faq";
import { pageMetadata } from "@/lib/marketing";

export const metadata = pageMetadata({
  title: "FAQ: pricing, fees, features and switching",
  description:
    "Answers about JanaGana: is it free, how fees work, memberships and renewals, event ticketing, donations and receipts, importing members, and exporting your data.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-6 py-14">
        <p className="jg-eyebrow">FAQ</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Questions about JanaGana
        </h1>
        <p className="mt-3 text-muted-foreground">
          JanaGana is free membership, event and donation software with a built-in CRM for community organizations.
          Here are straight answers to what treasurers and presidents ask us most.
        </p>
        <div className="mt-10">
          <FaqList faqs={FAQS} heading="Common questions" />
        </div>
        <div className="mt-10 rounded-2xl border border-border/80 p-6">
          <h2 className="text-lg font-bold text-foreground">Comparing options?</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {COMPARISONS.map((c) => (
              <li key={c.slug}>
                <Link href={`/vs/${c.slug}`} className="font-semibold text-primary hover:underline">JanaGana vs {c.name}</Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/sign-up" size="lg" className="mt-6">Start free</ButtonLink>
        </div>
      </article>
    </PageShell>
  );
}
