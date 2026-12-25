/** Shared static content and UI types. */

export type Lang = "de" | "en";
export const LANGS = ["de", "en"] as const;

/** A text that exists in both site languages. */
export type Localized = Record<Lang, string>;

export const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Day = (typeof DAYS)[number];

export interface DayHours {
  closed: boolean;
  open: string | null;
  close: string | null;
}

export interface OpeningException extends DayHours {
  date: string;
  note: Localized;
}

export interface AboutImage {
  url: string;
  /** Optional responsive candidates ("…-640.webp 640w, … 1024w, … <original>w"). Falls back to `url` alone. */
  srcSet?: string;
  alt: Localized;
  width: number;
  height: number;
}

export interface SiteSettings {
  name: string;
  phone: string;
  email: string;
  address: { street: string; postal_code: string; city: string };
  mapsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  about: Localized;
  aboutImages: AboutImage[];
  openingHours: Record<Day, DayHours>;
  exceptions: OpeningException[];
  legal: {
    impressum: Localized;
    privacy: Localized;
  };
}

/** The settings needed by the shared header/footer shell. */
export type ShellData = Pick<
  SiteSettings,
  "phone" | "email" | "address" | "instagramUrl" | "facebookUrl" | "openingHours" | "exceptions"
>;

export interface DietFlags {
  vegetarian: boolean | null;
  vegan: boolean | null;
  halal: boolean | null;
}

export interface MenuItemData {
  id: number;
  name: Localized;
  description: Localized;
  /** Decimal string as stored by the café (e.g. "8.50"). */
  price: string;
  available: boolean;
  featured: boolean;
  diet: DietFlags;
  allergens: string[] | null;
}

export interface MenuCategoryData {
  id: number;
  slug: string;
  name: Localized;
  note: Localized;
  items: MenuItemData[];
}
