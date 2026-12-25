import type { Metadata } from "next";
import type { Lang } from "./types";
import { withBasePath } from "./base-path";
import { SITE_URL } from "./site-url";

export type SeoPage =
  | "home"
  | "menu"
  | "about"
  | "contact"
  | "impressum"
  | "datenschutz"
  | "reservation"
  | "gallery";

/** Path segment (without language prefix) for each page. */
export const SEO_PATHS: Record<SeoPage, string> = {
  home: "",
  menu: "menu",
  about: "about",
  gallery: "gallery",
  contact: "contact",
  reservation: "reservation",
  impressum: "impressum",
  datenschutz: "datenschutz",
};

const TITLES: Record<Lang, Record<SeoPage, string>> = {
  de: {
    home: "KannVa Café & Coffee House Berlin – Frühstück, Kaffee, Lieblingsgerichte",
    menu: "Speisekarte – KannVa Café Berlin",
    about: "Über uns – KannVa Café Berlin",
    contact: "Kontakt & Öffnungszeiten – KannVa Café Berlin",
    impressum: "Impressum – KannVa",
    datenschutz: "Datenschutz – KannVa",
    reservation: "Tisch reservieren – KannVa Café Berlin",
    gallery: "Galerie – KannVa Café Berlin",
  },
  en: {
    home: "KannVa Café & Coffee House Berlin – Breakfast, Coffee, Favourite Dishes",
    menu: "Menu – KannVa Café Berlin",
    about: "About – KannVa Café Berlin",
    contact: "Contact & opening hours – KannVa Café Berlin",
    impressum: "Legal notice – KannVa",
    datenschutz: "Privacy policy – KannVa",
    reservation: "Book a table – KannVa Café Berlin",
    gallery: "Gallery – KannVa Café Berlin",
  },
};

const DESCS: Record<Lang, string> = {
  de: "KannVa Café & Coffee House in Berlin: Frühstück, Kaffee und Lieblingsgerichte. Speisekarte, Öffnungszeiten und Anfahrt.",
  en: "KannVa Café & Coffee House in Berlin: breakfast, coffee and favourite dishes. Menu, opening hours and directions.",
};

const OG_LOCALES: Record<Lang, string> = { de: "de_DE", en: "en_GB" };

export const SITE_NAME = "KannVa Café & Coffee House";
const OG_IMAGE_PATH = "/photos/interior-seating-1024.webp";
const OG_IMAGE_ALT: Record<Lang, string> = {
  de: "Sitzbereich im KannVa Café in Berlin",
  en: "Seating area at KannVa Café in Berlin",
};

/** Default document metadata for a language root layout. Per-page metadata overrides title/description/OG. */
export function rootMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: "KannVa Café & Coffee House Berlin",
    description: DESCS[lang],
    applicationName: SITE_NAME,
    icons: { icon: [{ url: withBasePath("/favicon.svg"), type: "image/svg+xml" }] },
  };
}

/** Metadata for the unprefixed legacy redirect helpers (never indexed). */
export const redirectMetadata: Metadata = {
  title: "Weiterleitung – KannVa",
  description: DESCS.de,
  robots: { index: false, follow: true },
};

/** Canonical URL for a page. The static export uses trailing slashes. */
export function pageUrl(lang: Lang, page: SeoPage): string {
  const segment = SEO_PATHS[page];
  return `${SITE_URL}/${lang}/${segment ? `${segment}/` : ""}`;
}

/** Shared per-page metadata (title, description, Open Graph, canonical, hreflang). */
export function pageMetadata(lang: Lang, page: SeoPage): Metadata {
  const canonical = pageUrl(lang, page);
  const de = pageUrl("de", page);
  const en = pageUrl("en", page);
  const title = TITLES[lang][page];
  const description = DESCS[lang];

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { de, en, "x-default": de },
    },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALES[lang],
      url: canonical,
      images: [
        {
          url: `${SITE_URL}${OG_IMAGE_PATH}`,
          width: 1024,
          height: 765,
          alt: OG_IMAGE_ALT[lang],
        },
      ],
    },
  };
}
