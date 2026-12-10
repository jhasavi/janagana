import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/marketing/faq-list";
import { JsonLd, breadcrumbJsonLd } from "@/components/marketing/json-ld";
import { PageShell } from "@/components/marketing/page-shell";
import { COMPARISONS, COMPETITOR_FACTS_CHECKED, getComparison } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/marketing";

type Props = { params: Promise<{ competitor: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ competitor: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const comparison = getComparison((await params).competitor);
  if (!comparison) return {};
  return pageMetadata({
    title: `JanaGana vs ${comparison.name}: a free ${comparison.name} alternative`,
    description: comparison.summary,
    path: `/vs/${comparison.slug}`,
  });
}

export default async function ComparisonPage({ params }: Props) {
  const comparison = getComparison((await params).competitor);
  if (!comparison) notFound();
  const { name } = comparison;
  const faqs = [
    { q: `Is JanaGana a good alternative to ${name}?`, a: comparison.summary },
    { q: `How do I switch from ${name} to JanaGana?`, a: comparison.switching },
    {
      q: `When is ${name} the better choice?`,
      a: `${name} is likely the better fit if: ${comparison.pickThemIf.join("; ").toLowerCase()}.`,
    },
  ];

  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: `JanaGana vs ${name}`, path: `/vs/${comparison.slug}` }])} />
      <article className="mx-auto max-w-4xl px-6 py-14">
        <p className="jg-eyebrow">Compare</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">JanaGana vs {name}</h1>
        <p className="mt-4 text-lg leading-8 text-foreground">{comparison.summary}</p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight text-foreground">How do JanaGana and {name} compare?</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border/80">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <caption className="sr-only">JanaGana compared with {name}</caption>
            <thead>
              <tr className="border-b border-border/70 bg-muted/60 text-left">
                <th scope="col" className="px-5 py-3 font-bold text-muted-foreground" />
                <th scope="col" className="px-5 py-3 font-bold text-muted-foreground">{name}</th>
                <th scope="col" className="px-5 py-3 font-bold text-foreground">JanaGana</th>
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row, index) => (
                <tr key={row.label} className={index !== comparison.rows.length - 1 ? "border-b border-border/60" : ""}>
                  <th scope="row" className="px-5 py-4 text-left align-top font-semibold text-foreground">{row.label}</th>
                  <td className="px-5 py-4 align-top text-muted-foreground">{row.them}</td>
                  <td className="px-5 py-4 align-top font-medium text-foreground">{row.janagana}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {name} details come from <a className="underline" href={comparison.website} rel="nofollow noopener">their public website</a>, checked {COMPETITOR_FACTS_CHECKED}. Check their site for current pricing.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="jg-card p-6">
            <h2 className="text-lg font-bold text-foreground">Choose {name} if…</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {comparison.pickThemIf.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" />{item}</li>)}
            </ul>
          </div>
          <div className="jg-card p-6">
            <h2 className="text-lg font-bold text-foreground">Choose JanaGana if…</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {comparison.pickJanaGanaIf.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>)}
            </ul>
          </div>
        </div>

        <h2 className="mt-12 text-2xl font-bold tracking-tight text-foreground">How do I switch from {name}?</h2>
        <p className="mt-3 leading-7 text-muted-foreground">{comparison.switching}</p>

        <div className="mt-12">
          <FaqList faqs={faqs} />
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <ButtonLink href="/sign-up" size="lg">Start free</ButtonLink>
          <Link href="/pricing" className="text-sm font-semibold text-primary hover:underline">See pricing</Link>
          <Link href="/faq" className="text-sm font-semibold text-primary hover:underline">Read the FAQ</Link>
        </div>
      </article>
    </PageShell>
  );
}
