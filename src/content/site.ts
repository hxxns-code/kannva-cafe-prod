import raw from "./site.json";
import { withBasePath, withBasePathSrcSet } from "@/lib/base-path";
import type { ShellData, SiteSettings } from "@/lib/types";

/** Authoritative site content. Edit site.json to update contact data, hours, texts and legal pages. */
export const SITE: SiteSettings = {
  ...raw,
  // Public asset URLs are root-relative in site.json; prefix them for sub-path hosting.
  aboutImages: raw.aboutImages.map((image) => ({
    ...image,
    url: withBasePath(image.url),
    srcSet: withBasePathSrcSet(image.srcSet),
  })),
};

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
