import type { MetadataRoute } from "next";
import { PAGE_SEGMENTS } from "@/lib/routes";
import { pageUrl, type SeoPage } from "@/lib/seo";
import { LANGS } from "@/lib/types";

export const dynamic = "force-static";

const PAGE_TO_SEO: Record<string, SeoPage> = {
  "": "home",
  menu: "menu",
  about: "about",
  gallery: "gallery",
  contact: "contact",
  reservation: "reservation",
  impressum: "impressum",
  datenschutz: "datenschutz",
};

/** Static /sitemap.xml with both languages and hreflang alternates per page. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const page of PAGE_SEGMENTS) {
    const seo = PAGE_TO_SEO[page];
    const languages: Record<string, string> = {};
    for (const lang of LANGS) languages[lang] = pageUrl(lang, seo);
    languages["x-default"] = pageUrl("de", seo);

    for (const lang of LANGS) {
      entries.push({ url: pageUrl(lang, seo), alternates: { languages } });
    }
  }

  return entries;
}
