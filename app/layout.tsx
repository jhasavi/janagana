import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@/components/marketing/analytics";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/components/marketing/json-ld";
import { configuredAppUrl } from "@/lib/environment";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/marketing";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(configuredAppUrl()),
  title: { default: `${SITE_TITLE} | JanaGana`, template: "%s | JanaGana" },
  description: SITE_DESCRIPTION,
  openGraph: { type: "website", siteName: "JanaGana", title: SITE_TITLE, description: SITE_DESCRIPTION, url: "/" },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${plusJakarta.variable} font-sans`}>
          <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
          <ThemeProvider>
            {children}
            <Toaster position="top-right" />
          </ThemeProvider>
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}
