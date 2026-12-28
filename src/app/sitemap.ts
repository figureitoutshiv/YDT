import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://yourtripdost.example";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/destinations", "/itineraries", "/how-it-works", "/about", "/contact", "/faq", ...["udaipur", "manali", "alleppey", "jaipur", "leh-ladakh", "munnar"].map((slug) => `/destinations/${slug}`), ...["golden-triangle", "across-ladakh", "slow-days-kerala", "rajasthan-palaces", "kashmir-by-the-lake", "kullu-valley"].map((slug) => `/itineraries/${slug}`)].map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
