import type { Lang } from "./types";

/**
 * Public route segments. The exported site uses trailing slashes
 * (`/de/menu/`), so that it works on any static host without rewrite rules.
 * Old URLs without the trailing slash are redirected by the host.
 */
export const PAGE_SEGMENTS = [
  "",
  "menu",
  "about",
  "gallery",
  "contact",
  "reservation",
  "impressum",
  "datenschutz",
] as const;

export type PageSegment = (typeof PAGE_SEGMENTS)[number];

/** Build an internal, trailing-slash URL for a language and page. */
export function localizedPath(lang: Lang, page = "", hash = ""): string {
  const clean = page.replace(/^\/+|\/+$/g, "");
  const base = clean ? `/${lang}/${clean}/` : `/${lang}/`;
  if (!hash) return base;
  return `${base}${hash.startsWith("#") ? hash : `#${hash}`}`;
}
