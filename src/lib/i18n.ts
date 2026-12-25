import type { Lang } from "./types";

const de = {
  skip: "Zum Inhalt springen",
  back_to_top: "Nach oben scrollen",
  nav_home: "Startseite",
  nav_menu: "Speisekarte",
  nav_about: "Über uns",
  nav_gallery: "Galerie",
  nav_contact: "Kontakt",
  nav_reserve: "Tisch reservieren",
  nav_open: "Menü öffnen",
  nav_close: "Menü schließen",
  nav_main: "Hauptnavigation",
  lang_switch: "Sprache wechseln",

  open_now: "Jetzt geöffnet",
  closed_now: "Jetzt geschlossen",
  hours: "Öffnungszeiten",
  hours_daily: "Täglich",
  hours_all: "Alle Zeiten ansehen",
  closed: "Geschlossen",
  closures: "Abweichende Öffnungszeiten",

  hero_title: "Ein guter Tag beginnt bei KannVa.",
  hero_sub:
    "Frühstück, Kaffee und Lieblingsgerichte – ein Ort zum Ankommen, Genießen und Wiederkommen.",
  hero_cta1: "Speisekarte entdecken",
  hero_cta2: "So findest du uns",
  home_inside_h: "Im Café",
  home_inside_p: "Ein Blick in unser Café.",
  featured_title: "Aus der Küche",
  all_menu: "Ganze Speisekarte ansehen",
  band_p: "Von Frühstück bis Pizza – die komplette Speisekarte.",

  about_h1: "Ein Ort zum Ankommen.",
  about_intro:
    "KannVa Café & Coffee House in Berlin – Frühstück, Kaffee und Lieblingsgerichte.",
  about_story_h: "Wer wir sind",
  about_visual_h: "Eindrücke",
  about_missing: "Hier erzählt das Café-Team bald mehr über sich.",
  about_close_h: "Wir freuen uns auf dich.",

  menu_title: "Speisekarte",
  menu_halal: "Halal-zertifiziert",
  menu_kicker: "01 / Menü entdecken",
  menu_overview: "Menüübersicht",
  menu_prices: "Preise",
  menu_search: "Gericht suchen",
  menu_search_label: "Speisekarte durchsuchen",
  menu_clear: "Suche zurücksetzen",
  menu_empty: "Keine Gerichte gefunden.",
  menu_empty_hint: "Versuch einen anderen Begriff oder sieh dir eine Kategorie an.",
  menu_cats: "Kategorien",
  menu_entries_one: "Eintrag",
  menu_entries: "Einträge",
  cats_items: "Gerichte",
  cats_items_one: "Gericht",
  unavailable: "Aktuell nicht verfügbar",
  allergens: "Allergene",
  allergen_note:
    "Angaben zu Allergenen und Ernährungsformen nennen wir nur, wenn das Café sie bestätigt hat. Bei Fragen oder Unverträglichkeiten sprich uns bitte an:",
  allergen_ask: "Allergene erfragen",
  diet_vegetarian: "Vegetarisch",
  diet_vegan: "Vegan",
  diet_halal: "Halal",
  a_gluten: "Gluten",
  a_crustaceans: "Krebstiere",
  a_eggs: "Eier",
  a_fish: "Fisch",
  a_peanuts: "Erdnüsse",
  a_soy: "Soja",
  a_milk: "Milch",
  a_nuts: "Schalenfrüchte",
  a_celery: "Sellerie",
  a_mustard: "Senf",
  a_sesame: "Sesam",
  a_sulphites: "Sulfite",
  a_lupin: "Lupinen",
  a_molluscs: "Weichtiere",

  contact_title: "Kontakt",
  address: "Adresse",
  phone: "Telefon",
  email: "E-Mail",
  follow: "Folge uns",
  directions: "Route in Google Maps",
  call: "Anrufen",
  visit_note: "Wir freuen uns auf Ihren Besuch.",

  footer_intro: "Frühstück, Kaffee und Lieblingsgerichte in Berlin.",
  footer_nav: "Fußzeile",
  visit_title: "Besuch uns",

  impressum: "Impressum",
  privacy: "Datenschutz",
  legal_missing:
    "Dieser Text wird vom Café bereitgestellt und ist noch nicht hinterlegt. Bitte wende dich bis dahin an die oben genannten Kontaktdaten.",

  gal_menu: "Zur Speisekarte",

  bk_title: "Tisch reservieren",

  reserve_lead:
    "Online-Reservierungen bieten wir nicht an. Deine Tischreservierung läuft persönlich per Telefon – ruf uns einfach an.",
  reserve_contact_overline: "SO ERREICHEN SIE UNS",
  reserve_how: "Telefonisch reservieren",
  reserve_ready: "Bitte halte Personenzahl, Wunschdatum und Uhrzeit bereit.",
  reserve_group:
    "Für größere Gruppen oder besondere Anlässe sprich uns bitte ebenfalls telefonisch an.",
  reserve_hours_overline: "GUT ZU WISSEN",

  nf_title: "Seite nicht gefunden",
  nf_body: "Diese Seite gibt es nicht.",
  nf_home: "Zur Startseite",

  redirecting: "Weiterleitung …",
} as const;

type Dict = Record<keyof typeof de, string>;

// Typed as Dict: the build fails if a translation key is missing in English.
const en: Dict = {
  skip: "Skip to content",
  back_to_top: "Back to top",
  nav_home: "Home",
  nav_menu: "Menu",
  nav_about: "About",
  nav_gallery: "Gallery",
  nav_contact: "Contact",
  nav_reserve: "Book a table",
  nav_open: "Open menu",
  nav_close: "Close menu",
  nav_main: "Main navigation",
  lang_switch: "Switch language",

  open_now: "Open now",
  closed_now: "Closed now",
  hours: "Opening hours",
  hours_daily: "Daily",
  hours_all: "See all hours",
  closed: "Closed",
  closures: "Special opening hours",

  hero_title: "A good day starts at KannVa.",
  hero_sub:
    "Breakfast, coffee and favourite dishes – a place to arrive, enjoy and come back to.",
  hero_cta1: "Explore the menu",
  hero_cta2: "Find us",
  home_inside_h: "Inside",
  home_inside_p: "A look inside our café.",
  featured_title: "From the kitchen",
  all_menu: "See the full menu",
  band_p: "From breakfast to pizza – the complete menu.",

  about_h1: "A place to arrive.",
  about_intro:
    "KannVa Café & Coffee House in Berlin – breakfast, coffee and favourite dishes.",
  about_story_h: "Who we are",
  about_visual_h: "A look inside",
  about_missing: "The café team will soon share more about themselves here.",
  about_close_h: "We look forward to seeing you.",

  menu_title: "Menu",
  menu_halal: "Halal certified",
  menu_kicker: "01 / Explore the menu",
  menu_overview: "Menu overview",
  menu_prices: "Prices",
  menu_search: "Search dishes",
  menu_search_label: "Search the menu",
  menu_clear: "Clear search",
  menu_empty: "No dishes found.",
  menu_empty_hint: "Try another term or browse a category.",
  menu_cats: "Categories",
  menu_entries_one: "Item",
  menu_entries: "Items",
  cats_items: "dishes",
  cats_items_one: "dish",
  unavailable: "Currently unavailable",
  allergens: "Allergens",
  allergen_note:
    "We only list allergen and dietary information once the café has confirmed it. If you have questions or intolerances, please ask us:",
  allergen_ask: "Ask about allergens",
  diet_vegetarian: "Vegetarian",
  diet_vegan: "Vegan",
  diet_halal: "Halal",
  a_gluten: "Gluten",
  a_crustaceans: "Crustaceans",
  a_eggs: "Eggs",
  a_fish: "Fish",
  a_peanuts: "Peanuts",
  a_soy: "Soy",
  a_milk: "Milk",
  a_nuts: "Tree nuts",
  a_celery: "Celery",
  a_mustard: "Mustard",
  a_sesame: "Sesame",
  a_sulphites: "Sulphites",
  a_lupin: "Lupin",
  a_molluscs: "Molluscs",

  contact_title: "Contact",
  address: "Address",
  phone: "Phone",
  email: "Email",
  follow: "Follow us",
  directions: "Directions in Google Maps",
  call: "Call",
  visit_note: "We look forward to welcoming you.",

  footer_intro: "Breakfast, coffee and favourite dishes in Berlin.",
  footer_nav: "Footer",
  visit_title: "Visit us",

  impressum: "Legal notice (Impressum)",
  privacy: "Privacy policy",
  legal_missing:
    "This text is provided by the café and has not been added yet. Until then, please use the contact details above.",

  gal_menu: "To the menu",

  bk_title: "Book a table",

  reserve_lead:
    "We do not offer online bookings. Reservations are handled personally by phone – just give us a call.",
  reserve_contact_overline: "HOW TO REACH US",
  reserve_how: "Reserve by phone",
  reserve_ready: "Please have your party size, preferred date and time ready.",
  reserve_group:
    "For larger groups or special occasions, please also give us a call.",
  reserve_hours_overline: "GOOD TO KNOW",

  nf_title: "Page not found",
  nf_body: "This page does not exist.",
  nf_home: "Back to home",

  redirecting: "Redirecting …",
};

export const dictionaries: Record<Lang, Dict> = { de, en };
export type TKey = keyof typeof de;
export type { Dict };

export const translate = (lang: Lang, key: TKey): string => dictionaries[lang][key];
/** Shorthand: `t(lang, "key")`. */
export const t = translate;

export const DAY_NAMES: Record<Lang, string[]> = {
  de: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
};

export const DATE_LOCALE: Record<Lang, string> = { de: "de-DE", en: "en-GB" };

/** Prices are stored as decimal strings ("8.50") and shown as €8,50 / €8.50. */
export function formatPrice(price: string, lang: Lang): string {
  const [int, frac = "00"] = price.split(".");
  const f = (frac + "00").slice(0, 2);
  return lang === "de" ? `€${int},${f}` : `€${int}.${f}`;
}
