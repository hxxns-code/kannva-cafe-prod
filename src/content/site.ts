import raw from "./site.json";
import type { ShellData, SiteSettings } from "@/lib/types";

/** Authoritative site content. Edit site.json to update contact data, hours, texts and legal pages. */
export const SITE: SiteSettings = raw;

/** Only what the shared header/footer need (e.g. for the client-rendered 404 page). */
export const SHELL: ShellData = {
  phone: SITE.phone,
  email: SITE.email,
  address: SITE.address,
  instagramUrl: SITE.instagramUrl,
  facebookUrl: SITE.facebookUrl,
  openingHours: SITE.openingHours,
  exceptions: SITE.exceptions,
};
