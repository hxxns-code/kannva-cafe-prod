import type { Lang } from "./types";

/**
 * Language saved from a previous language switch, else the browser's preferred
 * language (English browsers get /en, everyone else /de). Browser only.
 */
export function preferredLang(): Lang {
  try {
    const saved = localStorage.getItem("kannva-lang");
    if (saved === "en" || saved === "de") return saved;
  } catch {
    /* storage unavailable: fall back to the browser language */
  }
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : "de";
}
