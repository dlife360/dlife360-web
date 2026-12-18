import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { ClickTracking } from "@/components/ClickTracking";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

// Google Tag Manager runs on the live site only, so preview and local visits stay out of the reports.
// Google Analytics is added inside Tag Manager, not here, or every visit would be counted twice.
const GTM_ID = "GTM-M62ZSPJ2";
const isProd = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    // Meta (Facebook) Business domain verification for dlife360.com. Public value, not a secret.
    other: { "facebook-domain-verification": "zjnxgacqs1ts93y1pobowgvxjvzbwj" },
  },
};

export const viewport: Viewport = { themeColor: "#1a1a2e" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} antialiased`} data-scroll-behavior="smooth">
      {isProd && <GoogleTagManager gtmId={GTM_ID} />}
      <body className="flex min-h-dvh flex-col font-sans">
        {isProd && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" title="Google Tag Manager" style={{ display: "none", visibility: "hidden" }} />
          </noscript>
        )}
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-dark focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ClickTracking />
        <Analytics />
      </body>
    </html>
  );
}
