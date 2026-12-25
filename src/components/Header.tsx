"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { stripBasePath, withBasePath } from "@/lib/base-path";
import { LANGS, type Lang } from "@/lib/types";
import { t, type TKey } from "@/lib/i18n";
import type { OpenStatusSource } from "@/lib/hours";
import { localizedPath, type PageSegment } from "@/lib/routes";
import HeaderOpenStatus from "./HeaderOpenStatus";

const NAV_ITEMS: { page: PageSegment; label: TKey; emoji: string }[] = [
  { page: "", label: "nav_home", emoji: "🏠" },
  { page: "menu", label: "nav_menu", emoji: "🍽️" },
  { page: "about", label: "nav_about", emoji: "👋" },
  { page: "gallery", label: "nav_gallery", emoji: "📸" },
  { page: "contact", label: "nav_contact", emoji: "📍" },
];

function normalizePath(pathname: string | null): string {
  const clean = stripBasePath(pathname || "/").replace(/\/+$/, "");
  return clean || "/";
}

export default function Header({
  lang,
  openingHours,
  exceptions,
}: { lang: Lang } & OpenStatusSource) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const path = normalizePath(pathname);

  // Close the mobile menu after any route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (page: PageSegment) => {
    const base = `/${lang}${page ? `/${page}` : ""}`;
    if (page === "") return path === base;
    return path === base || path.startsWith(`${base}/`);
  };

  /**
   * Language switch: remember the choice and the scroll position, then navigate
   * to the same page in the other language (hash included). Each language is its
   * own root layout, so this is a full page load; ScrollRestore puts the scroll
   * position back on arrival.
   */
  const switchTo = (next: Lang) => {
    if (next === lang) return;
    const rest =
      stripBasePath(window.location.pathname).replace(/^\/(de|en)(?=\/|$)/, "") || "/";
    const hash = window.location.hash;
    const targetPath = `/${next}${rest.startsWith("/") ? rest : `/${rest}`}`;
    const target = `${withBasePath(targetPath)}${hash}`;
    try {
      localStorage.setItem("kannva-lang", next);
    } catch {
      /* storage unavailable: navigation still works */
    }
    try {
      sessionStorage.setItem("kannva-scroll", JSON.stringify({ path: targetPath, y: window.scrollY }));
    } catch {
      /* ignore */
    }
    window.location.assign(target);
  };

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href={localizedPath(lang)} className="wordmark">
          <img src={withBasePath("/logo-forest.svg")} alt="KannVa Café & Coffee House" width={110} height={52} />
        </Link>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <span className="sr">{open ? t(lang, "nav_close") : t(lang, "nav_open")}</span>
          <span aria-hidden="true" className="burger-lines" />
        </button>
        <nav id="main-nav" className={open ? "nav open" : "nav"} aria-label={t(lang, "nav_main")}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.page || "home"}
              href={localizedPath(lang, item.page)}
              className={isActive(item.page) ? "active" : undefined}
              aria-current={isActive(item.page) ? "page" : undefined}
            >
              <span aria-hidden="true" className="nav-emoji">{item.emoji}</span>
              {t(lang, item.label)}
            </Link>
          ))}
          <Link
            href={localizedPath(lang, "reservation")}
            className={isActive("reservation") ? "nav-cta active" : "nav-cta"}
            aria-current={isActive("reservation") ? "page" : undefined}
          >
            <span aria-hidden="true" className="nav-emoji">📅</span>
            {t(lang, "nav_reserve")}
          </Link>
          <div className="lang" role="group" aria-label={t(lang, "lang_switch")}>
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                className={l === lang ? "on" : undefined}
                aria-pressed={l === lang}
                lang={l}
                onClick={() => switchTo(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </nav>
        <HeaderOpenStatus lang={lang} openingHours={openingHours} exceptions={exceptions} />
      </div>
    </header>
  );
}
