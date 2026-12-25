import type { ReactNode } from "react";
import { SITE } from "@/content/site";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import Footer from "./Footer";
import Header from "./Header";
import ScrollRestore from "./ScrollRestore";
import ScrollTop from "./ScrollTop";

/** Shared public shell: skip link, header, main landmark, footer. */
export default function SiteLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <div id="root">
      <ScrollRestore />
      <a className="skip" href="#content">
        {t(lang, "skip")}
      </a>
      <Header lang={lang} openingHours={SITE.openingHours} exceptions={SITE.exceptions} />
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <Footer lang={lang} site={SITE} />
      <ScrollTop lang={lang} />
    </div>
  );
}
