import type { NextConfig } from "next";

/**
 * Content-Security-Policy, report-only first (audit F-28): violations are
 * reported in the browser console but nothing is blocked. After a soak
 * period with no unexpected reports, rename the header to
 * "Content-Security-Policy" to enforce it.
 * Allowances cover what the site actually loads: self, Stripe checkout,
 * GA4 (googletagmanager/google-analytics), the Datamoon pixel, Affitor affiliate tracking, and Vercel
 * Analytics/Speed Insights already in app/layout.tsx, self-hosted
 * next/font fonts, and data:/blob: images.
 */
const contentSecurityPolicyReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://app.datamoon.com https://va.vercel-scripts.com https://js.stripe.com https://affitor.com https://api.affitor.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://app.datamoon.com https://vitals.vercel-insights.com https://va.vercel-scripts.com https://affitor.com https://api.affitor.com",
  "frame-src https://js.stripe.com https://hooks.stripe.com",
  "form-action 'self' https://buy.stripe.com https://checkout.stripe.com",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.svg" }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy-Report-Only",
            value: contentSecurityPolicyReportOnly,
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
