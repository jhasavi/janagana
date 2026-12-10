import { configuredAppUrl } from "@/lib/environment";
import { SITE_DESCRIPTION, SITE_NAME, SUPPORT_EMAIL } from "@/lib/marketing";

type JsonLdData = Record<string, unknown> | Record<string, unknown>[];

/** Renders schema.org structured data. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: JsonLdData }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function organizationJsonLd() {
  const url = configuredAppUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${url}/#organization`,
    name: SITE_NAME,
    url,
    logo: `${url}/icon.svg`,
    description: SITE_DESCRIPTION,
    ...(SUPPORT_EMAIL ? { email: SUPPORT_EMAIL } : {}),
    // Add profile URLs (LinkedIn, G2, Capterra, AlternativeTo, Product Hunt) here as listings go live.
    sameAs: [] as string[],
  };
}

export function websiteJsonLd() {
  const url = configuredAppUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}/#website`,
    name: SITE_NAME,
    url,
    publisher: { "@id": `${url}/#organization` },
  };
}

export type Faq = { q: string; a: string };

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const url = configuredAppUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}
