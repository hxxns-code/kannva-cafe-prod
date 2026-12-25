import { SITE } from "@/content/site";
import { SITE_URL } from "./site-url";
import { DAYS } from "./types";

const SCHEMA_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** schema.org CafeOrCoffeeShop data, rendered as JSON-LD on the home pages only. */
export function cafeJsonLd() {
  const openingHoursSpecification = DAYS.flatMap((d, i) => {
    const h = SITE.openingHours[d];
    return h && !h.closed && h.open && h.close
      ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: SCHEMA_DAYS[i], opens: h.open, closes: h.close }]
      : [];
  });
  const sameAs = [SITE.instagramUrl, SITE.facebookUrl].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: SITE.name,
    url: SITE_URL,
    telephone: SITE.phone || undefined,
    email: SITE.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postal_code,
      addressLocality: SITE.address.city,
      addressCountry: "DE",
    },
    openingHoursSpecification,
    sameAs: sameAs.length ? sameAs : undefined,
  };
}
