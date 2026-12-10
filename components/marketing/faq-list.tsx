import { JsonLd, faqJsonLd, type Faq } from "@/components/marketing/json-ld";

/** Visible Q&A list plus matching FAQPage structured data. Answers stay visible (not collapsed) so they're easy to quote. */
export function FaqList({ faqs, heading = "Frequently asked questions", withJsonLd = true }: { faqs: Faq[]; heading?: string; withJsonLd?: boolean }) {
  return (
    <section aria-labelledby="faq-heading">
      {withJsonLd ? <JsonLd data={faqJsonLd(faqs)} /> : null}
      <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-foreground">{heading}</h2>
      <div className="mt-6 divide-y divide-border/70 rounded-2xl border border-border/80">
        {faqs.map((faq) => (
          <div key={faq.q} className="p-5">
            <h3 className="font-bold text-foreground">{faq.q}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{faq.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
