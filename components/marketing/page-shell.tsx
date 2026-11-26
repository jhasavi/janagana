import type { ReactNode } from "react";
import { MarketingFooter, MarketingNav } from "@/components/marketing/marketing-nav";
import { SUPPORT_EMAIL } from "@/lib/marketing";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <MarketingNav />
      <main id="main">{children}</main>
      <MarketingFooter />
    </div>
  );
}

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-6 py-14">
        <p className="jg-eyebrow">Legal</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated {updated}</p>
        <div className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6 [&_strong]:text-foreground">
          {children}
          <h2>Contact</h2>
          <p>
            {SUPPORT_EMAIL ? (
              <>
                Questions about this page? Email <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
              </>
            ) : (
              <>Questions about this page? Contact us through the address listed on our website.</>
            )}
          </p>
        </div>
      </article>
    </PageShell>
  );
}
