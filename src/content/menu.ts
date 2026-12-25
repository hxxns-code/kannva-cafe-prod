import raw from "./menu.json";
import type { Lang, Localized, MenuCategoryData } from "@/lib/types";

/** Published menu categories and items. Edit menu.json to update dishes and prices. */
export const MENU_CATEGORIES: MenuCategoryData[] = raw.categories;

/** Whether the café's menu is marked as halal certified (from the source menu). */
export const MENU_HALAL_CERTIFIED = raw.halalCertified;

export interface LocalizedValue {
  text: string;
  /** Set when the page language had no text and the German fallback is displayed. */
  lang?: Lang;
}

/**
 * Localize a text with the same fallback rule as the former API:
 * English falls back to German when empty; German never falls back.
 * A `lang` attribute is returned only when the fallback language differs from the page language.
 */
export function localized(value: Localized, pageLang: Lang): LocalizedValue {
  if (pageLang === "de") return { text: value.de ?? "" };
  const en = value.en ?? "";
  if (en.trim()) return { text: en };
  const de = value.de ?? "";
  return de.trim() ? { text: de, lang: "de" } : { text: "" };
}
