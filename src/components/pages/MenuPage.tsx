import { SITE } from "@/content/site";
import type { Lang } from "@/lib/types";
import MenuClient from "./MenuClient";

export default function MenuPage({ lang }: { lang: Lang }) {
  return (
    <MenuClient
      lang={lang}
      street={SITE.address.street}
      city={SITE.address.city}
      phone={SITE.phone}
    />
  );
}
