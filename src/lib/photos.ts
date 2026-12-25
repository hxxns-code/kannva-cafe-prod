import { withBasePath } from "./base-path";
import type { Lang, Localized } from "./types";

export interface PhotoDef {
  id: string;
  widths: number[];
  width: number;
  height: number;
  position: string;
  alt: Localized;
}

/**
 * Built-in brand photos (public/photos), WebP, several widths each.
 * Supplied by the owner, who confirmed all images are authentic photographs
 * taken at KannVa Café & Coffee House, including the food. Alt texts describe
 * what is visible. counterWall / coffeeCorner are crops framing the counter
 * and the KannVa lettering.
 */
export const PHOTOS = {
  counterWall: {
    id: "counter-wall",
    widths: [640, 960],
    width: 960,
    height: 716,
    position: "50% 50%",
    alt: {
      de: "Theke mit Espressomaschine, Kaffeemühlen und dem goldenen KannVa-Schriftzug an der gekachelten Wand",
      en: "Counter with espresso machine, coffee grinders and the golden KannVa lettering on the tiled wall",
    },
  },
  coffeeCorner: {
    id: "coffee-corner",
    widths: [640, 840],
    width: 840,
    height: 628,
    position: "50% 50%",
    alt: {
      de: "Espressomaschine, Kaffeemühle und gestapelte Tassen unter dem goldenen KannVa-Schriftzug",
      en: "Espresso machine, coffee grinder and stacked cups beneath the golden KannVa lettering",
    },
  },
  interior: {
    id: "interior-seating",
    widths: [640, 1024, 1600],
    width: 2400,
    height: 1792,
    position: "88% 50%",
    alt: {
      de: "Sitzbereich im Café mit Lederstühlen, einem weißen Esstisch, Papierlampen und dem KannVa-Schriftzug an der Wand",
      en: "Seating area in the café with leather armchairs, a white dining table, paper lanterns and the KannVa lettering on the wall",
    },
  },
  displayCase: {
    id: "display-case",
    widths: [640, 1024, 1600],
    width: 2400,
    height: 1792,
    position: "50% 45%",
    alt: {
      de: "Vitrine mit Gebäck, Kuchen, belegten Brötchen und Salaten im Becher",
      en: "Display case with pastries, cakes, filled rolls and salads in cups",
    },
  },
  pizzaSesame: {
    id: "pizza-sesame",
    widths: [640, 1024, 1600],
    width: 2400,
    height: 1792,
    position: "50% 55%",
    alt: {
      de: "Pizza mit Sesam, Kräutern, Zwiebeln und Paprika auf einem weißen Teller",
      en: "Pizza with sesame seeds, herbs, onions and peppers on a white plate",
    },
  },
  pizzaSauce2: {
    id: "pizza-sauce-2",
    widths: [640, 1024, 1600],
    width: 2400,
    height: 1792,
    position: "50% 58%",
    alt: {
      de: "Belegte Pizza mit Oliven, Paprika, Basilikum und heller Sauce auf einem Holztisch",
      en: "Topped pizza with olives, peppers, basil and a light sauce on a wooden table",
    },
  },
  pizzaWindow: {
    id: "pizza-window",
    widths: [640, 1024, 1600],
    width: 2400,
    height: 1792,
    position: "50% 60%",
    alt: {
      de: "Pizza mit Tomaten, Basilikum und geschmolzenem Käse auf einem weißen Teller an einem Tisch am Fenster",
      en: "Pizza with tomatoes, basil and melted cheese on a white plate on a table by the window",
    },
  },
  pizzaSauce: {
    id: "pizza-sauce",
    widths: [640, 1024, 1600],
    width: 2400,
    height: 1792,
    position: "50% 58%",
    alt: {
      de: "Belegte Pizza mit Oliven, Paprika und heller Sauce auf einem weißen Teller",
      en: "Topped pizza with olives, peppers and a light sauce on a white plate",
    },
  },
  pizzaPink: {
    id: "pizza-pink",
    widths: [640, 1024, 1600],
    width: 2400,
    height: 1792,
    position: "50% 58%",
    alt: {
      de: "Pizza mit Fleisch- und Gemüsebelag, Basilikum und rosafarbener Sauce",
      en: "Pizza with meat and vegetable toppings, basil and a pink sauce",
    },
  },
  pizzaSausage: {
    id: "pizza-sausage",
    widths: [640, 1024, 1600],
    width: 2400,
    height: 1792,
    position: "50% 58%",
    alt: {
      de: "Pizza mit Wurstscheiben, geschmolzenem Käse und Basilikum",
      en: "Pizza with sausage slices, melted cheese and basil",
    },
  },
} satisfies Record<string, PhotoDef>;

export const photoSrcSet = (p: PhotoDef) =>
  p.widths.map((w) => `${withBasePath(`/photos/${p.id}-${w}.webp`)} ${w}w`).join(", ");

/** Default <img src>: the smallest variant that is at least 1024 px wide, else the largest. */
export const photoSrc = (p: PhotoDef) =>
  withBasePath(`/photos/${p.id}-${p.widths.find((w) => w >= 1024) ?? p.widths[p.widths.length - 1]}.webp`);

export const photoAlt = (p: PhotoDef, lang: Lang) => p.alt[lang];
