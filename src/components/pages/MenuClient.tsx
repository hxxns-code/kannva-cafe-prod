"use client";

import { useMemo, useState } from "react";
import { MENU_CATEGORIES, localized } from "@/content/menu";
import { formatPrice, t, type TKey } from "@/lib/i18n";
import { PHOTOS } from "@/lib/photos";
import type { Lang, MenuItemData } from "@/lib/types";
import { Photo } from "../Photo";

function norm(s: string) {
  return s
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function Item({ item, lang }: { item: MenuItemData; lang: Lang }) {
  const name = localized(item.name, lang);
  const desc = localized(item.description, lang);
  // Only explicit, café-verified `true` flags are ever shown. null (= unverified) renders nothing.
  const tags = [
    item.diet.vegan && t(lang, "diet_vegan"),
    item.diet.vegetarian && t(lang, "diet_vegetarian"),
    item.diet.halal && t(lang, "diet_halal"),
  ].filter(Boolean) as string[];

  return (
    <li className={item.available ? "dish" : "dish off"}>
      <div className="dish-main">
        <div className="dish-head">
          <h3 lang={name.lang}>{name.text}</h3>
          <span className="leader" aria-hidden="true" />
          <span className="price">{formatPrice(item.price, lang)}</span>
        </div>
        {desc.text && (
          <p className="dish-desc" lang={desc.lang}>
            {desc.text}
          </p>
        )}
        {!item.available && <p className="badge warn">{t(lang, "unavailable")}</p>}
        {(tags.length > 0 || (item.allergens && item.allergens.length > 0)) && (
          <p className="tags">
            {tags.map((x) => (
              <span key={x} className="badge">
                {x}
              </span>
            ))}
            {item.allergens && item.allergens.length > 0 && (
              <span className="allergens">
                <b>{t(lang, "allergens")}:</b>{" "}
                {item.allergens.map((a) => t(lang, `a_${a}` as TKey)).join(", ")}
              </span>
            )}
          </p>
        )}
      </div>
    </li>
  );
}

export default function MenuClient({
  lang,
  street,
  city,
  phone,
}: {
  lang: Lang;
  street: string;
  city: string;
  phone: string;
}) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const n = norm(q.trim());
    if (!n) return MENU_CATEGORIES;
    return MENU_CATEGORIES.map((c) => ({
      ...c,
      items: c.items.filter(
        (i) =>
          norm(localized(i.name, lang).text).includes(n) ||
          norm(localized(i.description, lang).text).includes(n),
      ),
    })).filter((c) => c.items.length);
  }, [q, lang]);

  const tel = phone.replace(/[^+\d]/g, "");
  const filteredCount = filtered.reduce((total, category) => total + category.items.length, 0);
  const totalItems = MENU_CATEGORIES.reduce((total, category) => total + category.items.length, 0);

  return (
    <div className="menu-page editorial-menu-page">
      <header className="editorial-menu-mast">
        <div className="wrap editorial-menu-mast-grid">
          <div className="editorial-menu-mast-copy">
            <p className="editorial-overline">
              KANNVA / {city} · {street}
            </p>
            <h1>{t(lang, "menu_title")}</h1>
            <p>
              {street}, {city}
            </p>
            <div
              className="editorial-menu-mast-meta"
              aria-label={lang === "de" ? "Menüübersicht" : "Menu overview"}
            >
              <span>
                <b>{MENU_CATEGORIES.length}</b>
                {lang === "de" ? "KATEGORIEN" : "CATEGORIES"}
              </span>
              <span>
                <b>{totalItems}</b>
                {lang === "de" ? "MENÜPUNKTE" : "MENU ITEMS"}
              </span>
            </div>
          </div>
          <figure>
            <Photo p={PHOTOS.pizzaWindow} lang={lang} sizes="(max-width: 760px) 100vw, 42vw" ratio="5/4" eager />
          </figure>
        </div>
      </header>
      <div className="wrap editorial-menu-content">
        <div className="menu-tools">
          <div className="editorial-menu-tools-head">
            <span>{lang === "de" ? "01 / MENÜ ENTDECKEN" : "01 / EXPLORE THE MENU"}</span>
            <span>
              {filteredCount} {lang === "de" ? "EINTRÄGE" : "ITEMS"}
            </span>
          </div>
          <div className="search">
            <label htmlFor="menu-q" className="sr">
              {t(lang, "menu_search_label")}
            </label>
            <input
              id="menu-q"
              type="search"
              value={q}
              placeholder={t(lang, "menu_search")}
              onChange={(e) => setQ(e.target.value)}
              autoComplete="off"
            />
            {q && (
              <button type="button" className="clear" onClick={() => setQ("")} aria-label={t(lang, "menu_clear")}>
                ×
              </button>
            )}
          </div>
          <nav className="chips" aria-label={t(lang, "menu_cats")}>
            {MENU_CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  history.replaceState(null, "", `#${c.slug}`);
                  document.getElementById(c.slug)?.scrollIntoView({
                    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                  });
                }}
              >
                {localized(c.name, lang).text}
              </a>
            ))}
          </nav>
        </div>

        <p className="sr" role="status" aria-live="polite">
          {q ? `${filteredCount} ${t(lang, "cats_items")}` : ""}
        </p>
        {filtered.length === 0 ? (
          <div className="empty">
            <h2 className="h2">{t(lang, "menu_empty")}</h2>
            <p>{t(lang, "menu_empty_hint")}</p>
            <button className="btn" onClick={() => setQ("")}>
              {t(lang, "menu_clear")}
            </button>
          </div>
        ) : (
          filtered.map((c) => {
            const cName = localized(c.name, lang);
            const cNote = localized(c.note, lang);
            return (
              <section key={c.id} id={c.slug} className="menu-cat" aria-labelledby={`h-${c.slug}`}>
                <header>
                  <span className="cat-num" aria-hidden="true">
                    {String((MENU_CATEGORIES.findIndex((x) => x.id === c.id) ?? 0) + 1).padStart(2, "0")}
                  </span>
                  <h2 id={`h-${c.slug}`} className="h2" lang={cName.lang}>
                    {cName.text}
                  </h2>
                  {cNote.text && (
                    <p className="cat-note" lang={cNote.lang}>
                      {cNote.text}
                    </p>
                  )}
                </header>
                <ul className="dishes">
                  {c.items.map((i) => (
                    <Item key={i.id} item={i} lang={lang} />
                  ))}
                </ul>
              </section>
            );
          })
        )}

        <aside id="allergene" className="allergen-box editorial-allergen">
          <h2 className="h3">{t(lang, "allergens")}</h2>
          <p>{t(lang, "allergen_note")}</p>
          {tel && (
            <a className="btn" href={`tel:${tel}`}>
              {t(lang, "allergen_ask")}: {phone}
            </a>
          )}
        </aside>
      </div>
    </div>
  );
}
