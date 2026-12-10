import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { AUDIENCES } from "@/lib/audiences";
import { COMPARISONS } from "@/lib/comparisons";
import { DEMO_URL } from "@/lib/marketing";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-background/85 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-lg focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-bold"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-extrabold tracking-tight text-foreground">
          JanaGana
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/#features"
            className="hidden text-sm font-semibold text-muted-foreground hover:text-foreground md:inline-block"
          >
            Features
          </Link>
          <Link
            href="/#compare"
            className="hidden text-sm font-semibold text-muted-foreground hover:text-foreground md:inline-block"
          >
            Compare
          </Link>
          <Link
            href="/pricing"
            className="hidden text-sm font-semibold text-muted-foreground hover:text-foreground md:inline-block"
          >
            Pricing
          </Link>
          <Link
            href="/faq"
            className="hidden text-sm font-semibold text-muted-foreground hover:text-foreground md:inline-block"
          >
            FAQ
          </Link>
          <ButtonLink href="/sign-in" variant="ghost" size="sm">
            Sign in
          </ButtonLink>
          {DEMO_URL ? (
            <ButtonLink href={DEMO_URL} variant="secondary" size="sm" className="hidden sm:inline-flex">
              Book a demo
            </ButtonLink>
          ) : null}
          <ButtonLink href="/sign-up" size="sm">
            Start free
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-muted-foreground">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-bold text-foreground">Product</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
              <li><Link href="/faq" className="hover:text-foreground">FAQ</Link></li>
              <li><Link href="/about" className="hover:text-foreground">About</Link></li>
              <li><Link href="/security" className="hover:text-foreground">Security</Link></li>
              {DEMO_URL ? (
                <li><Link href={DEMO_URL} className="hover:text-foreground">Book a demo</Link></li>
              ) : null}
            </ul>
          </div>
          <div>
            <p className="font-bold text-foreground">Who it&apos;s for</p>
            <ul className="mt-3 space-y-2">
              {AUDIENCES.map((a) => (
                <li key={a.slug}><Link href={`/for/${a.slug}`} className="hover:text-foreground">{a.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-foreground">Compare</p>
            <ul className="mt-3 space-y-2">
              {COMPARISONS.map((c) => (
                <li key={c.slug}><Link href={`/vs/${c.slug}`} className="hover:text-foreground">JanaGana vs {c.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} JanaGana. Membership and event software for nonprofits and small businesses.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Link href="/sign-in" className="hover:text-foreground">Sign in</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
