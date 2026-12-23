import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { DeferredChatling } from "@/components/DeferredChatling";
import { DeferredWidgets } from "@/components/DeferredWidgets";
import { MarketingNoScript, MarketingScripts } from "@/components/MarketingScripts";
import { MetaPixel } from "@/components/MetaPixel";
import { organizationGraph } from "@/lib/schema";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { EMAIL, PHONE_DISPLAY, SITE_NAME, SITE_URL } from "@/lib/site";

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const fbDomainVerification = process.env.NEXT_PUBLIC_FB_DOMAIN_VERIFICATION;

const geistSans = localFont({
  src: "../fonts/geist-latin-wght-normal.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});

const marcellus = localFont({
  src: "../fonts/marcellus-latin-400-normal.woff2",
  variable: "--font-marcellus",
  weight: "400",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Coworking Space in Basavanagudi, Bangalore | Spacio",
  description:
    "Premium coworking in Basavanagudi near Gandhi Bazaar. Private cabins, desks, meeting rooms and virtual office. Book a tour.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Coworking space",
  keywords: [...SEO_KEYWORDS.site],
  openGraph: {
    title: "Coworking Space in Basavanagudi, Bangalore | Spacio",
    description:
      "Thoughtfully designed workspaces in Basavanagudi for founders, professionals and teams in South Bengaluru.",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-spacio.jpg",
        width: 1200,
        height: 630,
        alt: "Spacio Workspace in Basavanagudi, Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coworking Space in Basavanagudi, Bangalore | Spacio",
    description:
      "Thoughtfully designed workspaces in Basavanagudi for founders, professionals and teams in South Bengaluru.",
    images: ["/og-spacio.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon-180.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
  ...(googleSiteVerification || fbDomainVerification
    ? {
        verification: {
          ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
          ...(fbDomainVerification
            ? { other: { "facebook-domain-verification": fbDomainVerification } }
            : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#2a1533",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM facts" />
        <JsonLd data={organizationGraph()} />
        <MetaPixel />
      </head>
      <body className={`${geistSans.variable} ${marcellus.variable} font-sans antialiased`} suppressHydrationWarning>
        <MarketingNoScript />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <Suspense fallback={null}>
          <DeferredWidgets />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MarketingScripts />
        <DeferredChatling />
        <p className="sr-only" aria-hidden="false">
          {SITE_NAME}, phone {PHONE_DISPLAY}, email {EMAIL}. Address: No. 7, Sree Devi Complex, N.A.T. Road,
          Gandhi Bazaar, Basavanagudi, Bengaluru, Karnataka 560004, India.
        </p>
      </body>
    </html>
  );
}
