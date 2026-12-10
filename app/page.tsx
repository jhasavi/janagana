import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { resolveTenantForDashboard } from "@/lib/tenant";
import { redirectForZeroTenantAccess } from "@/lib/tenant/onboarding-redirect";
import { LandingPage } from "@/components/marketing/landing-page";
import { SITE_DESCRIPTION, SITE_TITLE, pageMetadata } from "@/lib/marketing";

export const metadata = {
  ...pageMetadata({ title: `${SITE_TITLE} | JanaGana`, description: SITE_DESCRIPTION, path: "/" }),
  title: { absolute: `${SITE_TITLE} | JanaGana` },
};

export default async function HomePage() {
  const user = await getCurrentUser();
  if (!user) {
    return <LandingPage />;
  }

  const resolution = await resolveTenantForDashboard();
  if (resolution.staleCookieIgnored) {
    redirect("/api/select-tenant?reason=stale-cookie");
  }

  if (resolution.status === "ZERO_TENANTS") {
    console.info("ZERO_TENANTS_ONBOARDING");
    return redirectForZeroTenantAccess();
  }

  if (resolution.status === "ONE_TENANT") {
    if (resolution.source === "single-tenant") {
      redirect("/api/select-tenant?reason=auto-single");
    }
    console.info("ONE_TENANT_AUTO_SELECT");
    redirect("/dashboard");
  }

  console.info("MULTI_TENANT_SELECT_ORG");
  redirect("/select-organization");
}
