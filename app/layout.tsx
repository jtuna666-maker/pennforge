import type { Metadata } from "next";
import Script from "next/script";
import { Archivo, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { brand, contact, faqs, pricing, seo } from "@/lib/site-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const title = "PennForge | You do your job. We handle the phones.";
// Audit Fix 9 wording, under 155 characters so it does not truncate in search results.
const description =
  "Lucy, the AI phone receptionist for contractors, answers calls 24/7, takes messages, and emails you a summary after every call. From $199/month.";

export const metadata: Metadata = {
  metadataBase: new URL(seo.canonicalUrl),
  title,
  description,
  authors: [{ name: brand.name }],
  creator: brand.name,
  alternates: {
    // Canonical home URL, trailing-slash form to match the sitemap.
    canonical: "https://www.pennforge.app/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pennforge.app/",
    siteName: seo.siteName,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * Structured data: Organization + Service/Offers + FAQPage.
 * No review/aggregate-rating schema - PennForge is pre-launch and we do
 * not invent ratings, reviews, or customer counts.
 */
function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: brand.name,
        slogan: brand.tagline,
        url: seo.canonicalUrl,
        email: contact.email,
        telephone: "+1-570-529-9998",
        founder: { "@type": "Person", name: "Jesse Tunnicliff" },
        areaServed: "Pennsylvania",
        sameAs: [
          "https://facebook.com/pennforge",
          "https://www.instagram.com/pennforge",
        ],
      },
      {
        "@type": "Service",
        name: "PennForge — Lucy AI Phone Receptionist",
        description,
        provider: {
          "@type": "Organization",
          name: brand.name,
          url: seo.canonicalUrl,
        },
        serviceType:
          "AI phone receptionist for contractors and home services",
        areaServed: "Pennsylvania",
        brand: { "@type": "Brand", name: brand.name },
        offers: [
          {
            "@type": "Offer",
            name: "Monthly",
            price: pricing.monthlyPrice,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: "https://www.pennforge.app/onboarding?plan=monthly",
            description: `$${pricing.monthlyPrice}/month + $${pricing.setupFee} one-time onboarding. ${pricing.includedMinutes.toLocaleString("en-US")} AI minutes included; $${pricing.overageRate.toFixed(2)}/min overage.`,
          },
          {
            "@type": "Offer",
            name: "6-Month",
            price: 1074,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: "https://www.pennforge.app/onboarding?plan=6-month",
            description: `$1,074 prepaid for 6 months, onboarding waived. ${pricing.includedMinutes.toLocaleString("en-US")} AI minutes included per month; $${pricing.overageRate.toFixed(2)}/min overage.`,
          },
          {
            "@type": "Offer",
            name: "Yearly",
            price: 1990,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: "https://www.pennforge.app/onboarding?plan=yearly",
            description: `$1,990 prepaid for 12 months, onboarding waived. ${pricing.includedMinutes.toLocaleString("en-US")} AI minutes included per month; $${pricing.overageRate.toFixed(2)}/min overage.`,
          },
        ],
      },
      {
        // Mapped straight from lib/site-config.ts so the schema always
        // matches the visible FAQ text word for word.
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-navy-950 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-forge-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900"
        >
          Skip to content
        </a>
        <JsonLd />
        {children}
        <Analytics />
        <SpeedInsights />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XBEHCRG1LC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XBEHCRG1LC');`}
        </Script>
        <Script
          src="https://api.affitor.com/js/affitor-tracker.js"
          data-affitor-program-id="1601"
          strategy="afterInteractive"
        />
        <Script id="datamoon-pixel" strategy="afterInteractive">
          {`(function(s, p, i, c, e) {
    s[e] = s[e] || function() { (s[e].a = s[e].a || []).push(arguments); };
    s[e].l = 1 * new Date();
    var t = new Date().getTime();
    var k = c.createElement("script"), a = c.getElementsByTagName("script")[0];
    k.async = 1, k.src = p + "?request_id=" + i + "&t=" + t, a.parentNode.insertBefore(k, a);
    s.pixelClientId = i;
  })(window, "https://app.datamoon.com/script", "pennforgeapp", document, "script");`}
        </Script>
      </body>
    </html>
  );
}

