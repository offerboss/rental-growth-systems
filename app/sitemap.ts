import type { MetadataRoute } from "next";

import { industryPages, resourcePages, solutionPages } from "./lib/seo/content";
import { SITE_URL } from "./lib/seo/site-config";

// Static routes whose copy does not live in a content object.
// `lastmod` is the YYYY-MM-DD of that page's last substantive content
// change, taken from git history of the page's own copy (not shared
// chrome, and never the build timestamp). Leave it unset to omit
// <lastmod> — do not substitute today's date.
const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  lastmod?: string;
}> = [
  // 2026-12-17: homepage definition, directory coverage, and RentStuff status.
  { path: "/", changeFrequency: "weekly", priority: 1, lastmod: "2026-12-17" },
  // 2026-12-17: solutions hub explanations for the three systems.
  { path: "/solutions", changeFrequency: "monthly", priority: 0.9, lastmod: "2026-12-17" },
  // 2026-12-13: event and equipment card subheadlines. Cards show name and heroSubheadline.
  { path: "/industries", changeFrequency: "monthly", priority: 0.8, lastmod: "2026-12-13" },
  // 2026-12-17: marketing-channels card reading time changed (15 min to 16 min).
  { path: "/resources", changeFrequency: "weekly", priority: 0.7, lastmod: "2026-12-17" },
  // 2026-12-26: page introduced (AI Search Revolution lead magnet).
  { path: "/ai-search-guide", changeFrequency: "monthly", priority: 0.7, lastmod: "2026-12-26" },
  // abccd88 (2026-10-11): page introduced. Unchanged since.
  { path: "/provider-network", changeFrequency: "monthly", priority: 0.7, lastmod: "2026-10-11" },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3, lastmod: "2026-10-11" },
  { path: "/terms-of-service", changeFrequency: "yearly", priority: 0.3, lastmod: "2026-10-11" },
];

function sitemapEntry(
  path: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
  lastmod?: string,
): MetadataRoute.Sitemap[number] {
  const entry: MetadataRoute.Sitemap[number] = {
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  };
  // Pass the date string through. Next writes it as <lastmod> verbatim.
  // A Date would be serialized with a time, and `new Date()` would stamp
  // the build. Omit the property when there is no verified date.
  if (lastmod) entry.lastModified = lastmod;
  return entry;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_ROUTES.map((route) =>
    sitemapEntry(route.path, route.changeFrequency, route.priority, route.lastmod),
  );

  const industryEntries = industryPages.map((page) =>
    sitemapEntry(`/industries/${page.slug}`, "monthly", 0.7, page.updatedAt),
  );

  const resourceEntries = resourcePages.map((page) =>
    sitemapEntry(`/resources/${page.slug}`, "monthly", 0.6, page.updatedAt),
  );

  const solutionEntries = solutionPages.map((page) =>
    sitemapEntry(`/solutions/${page.slug}`, "monthly", 0.8, page.updatedAt),
  );

  return [...staticEntries, ...industryEntries, ...resourceEntries, ...solutionEntries];
}
