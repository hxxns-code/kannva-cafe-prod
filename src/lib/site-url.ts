/**
 * Public origin used in canonical URLs, hreflang, Open Graph, JSON-LD,
 * sitemap.xml and robots.txt. Configure via NEXT_PUBLIC_SITE_URL at build time.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://kannvacafe.de"
).replace(/\/+$/, "");
