import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/marketing/faq-list";
import { JsonLd, breadcrumbJsonLd } from "@/components/marketing/json-ld";
import { PageShell } from "@/components/marketing/page-shell";
import { AUDIENCES, getAudience } from "@/lib/audiences";
import { COMPARISONS } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/marketing";

type Props = { params: Promise<{ audience: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ audience: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const audience = getAudience((await params).audience);
  if (!audience) return {};
  return pageMetadata({ title: audience.title, description: audience.description, path: `/for/${audience.slug}` });
}

export default async function AudiencePage({ params }: Props) {
  const audience = getAudience((await params).audience);
  if (!audience) notFound();

  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: audience.name, path: `/for/${audience.slug}` }])} />
      <article className="mx-auto max-w-4xl px-6 py-14">
        <p className="jg-eyebrow">For {audience.name.toLowerCase()}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{audience.title}</h1>
        <p className="mt-4 text-lg leading-8 text-foreground">{audience.intro}</p>
        <ButtonLink href="/sign-up" size="lg" className="mt-6">Start free</ButtonLink>

        <h2 className="mt-12 text-2xl font-bold tracking-tight text-foreground">What can {audience.name.toLowerCase()} do with JanaGana?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {audience.jobs.map((job) => (
            <div key={job.title} className="jg-card p-5">
              <h3 className="font-bold text-foreground">{job.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{job.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <FaqList faqs={audience.faqs} />
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          Switching from another tool? Compare JanaGana with{" "}
          {COMPARISONS.map((c, index) => (
            <span key={c.slug}>
              <Link href={`/vs/${c.slug}`} className="font-semibold text-primary hover:underline">{c.name}</Link>
              {index < COMPARISONS.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </article>
    </PageShell>
  );
}
