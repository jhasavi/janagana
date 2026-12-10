"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

// Namaste Group > NamasteNeedham GA4 property. Override with NEXT_PUBLIC_GA_MEASUREMENT_ID.
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-S9C9BN1BEB";

// Private, signed-in or per-organization areas are never tracked.
const EXCLUDED_PREFIXES = [
  "/dashboard",
  "/portal",
  "/onboarding",
  "/select-organization",
  "/sign-in",
  "/sign-up",
  "/api",
];

export function Analytics() {
  const pathname = usePathname() ?? "";

  if (process.env.NODE_ENV !== "production") return null;
  if (EXCLUDED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
