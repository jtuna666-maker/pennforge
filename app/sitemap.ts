import type { MetadataRoute } from "next";
import { seo } from "@/lib/site-config";

// Real last-modified dates, updated by hand when a page's content changes.
// Do not use `new Date()` here: a lastmod that is always "today" tells
// crawlers nothing (audit F-17).
const LAST_MODIFIED = "2026-12-30";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = seo.canonicalUrl.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/onboarding`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/privacy-policy`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms-of-service`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
  ];
}
