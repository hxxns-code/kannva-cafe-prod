"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { stripBasePath } from "@/lib/base-path";
import { t } from "@/lib/i18n";
import { preferredLang } from "@/lib/preferred-lang";
import { localizedPath } from "@/lib/routes";
import type { Lang, ShellData } from "@/lib/types";
import Footer from "./Footer";
import Header from "./Header";

/**
 * 404 content. The static 404.html is shared by every URL, so the language is
 * chosen in the browser from the path prefix (/de, /en) or the saved/browser
 * language. The first paint is German, matching the exported <html lang="de">.
 * The data for the header/footer is passed in by the server component so that
 * this client bundle does not have to include the whole site content.
 */
export default function NotFoundView({ site }: { site: ShellData }) {
  const [lang, setLang] = useState<Lang>("de");

  useEffect(() => {
    const path = stripBasePath(window.location.pathname);
    const l: Lang =
      path === "/en" || path.startsWith("/en/")
        ? "en"
        : path === "/de" || path.startsWith("/de/")
          ? "de"
          : preferredLang();
    setLang(l);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const apply = () => {
      document.title = `${t(lang, "nf_title")} – KannVa`;
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", t(lang, "nf_body"));
    };
    apply();
    // Next's head manager finishes hydration after mount and would otherwise
    // put the static German title back on English 404s.
    const id = window.setTimeout(apply, 0);
    return () => window.clearTimeout(id);
  }, [lang]);

  return (
    <div id="root">
      <a className="skip" href="#content">
        {t(lang, "skip")}
      </a>
      <Header lang={lang} openingHours={site.openingHours} exceptions={site.exceptions} />
      <main id="content" tabIndex={-1}>
        <div className="wrap state">
          <h1 className="h1">{t(lang, "nf_title")}</h1>
          <p>{t(lang, "nf_body")}</p>
          <Link className="btn primary" href={localizedPath(lang)}>
            {t(lang, "nf_home")}
          </Link>
        </div>
      </main>
      <Footer lang={lang} site={site} />
    </div>
  );
}
