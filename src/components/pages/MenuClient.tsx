"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MENU_CATEGORIES, MENU_HALAL_CERTIFIED, localized } from "@/content/menu";
import { formatPrice, t, type TKey } from "@/lib/i18n";
import { PHOTOS } from "@/lib/photos";
import type { Lang, Localized, MenuItemData } from "@/lib/types";
import { Photo } from "../Photo";

const CATEGORY_EMOJI: Record<string, string> = {
  pizza: "🍕",
  kaffee: "☕",
  tee: "🍵",
  "saefte-mocktails": "🧃",
  fruehstueck: "🍳",
  pasta: "🍝",
  "salat-suppe-snacks": "🥗",
};

const categoryEmoji = (slug: string) => CATEGORY_EMOJI[slug] ?? "🍽️";

function norm(s: string) {
  return s
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss");
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

interface PriceLine {
  label: Localized | null;
  price: string;
}

function priceLines(item: MenuItemData): PriceLine[] {
  if (item.prices?.length) return item.prices;
  return item.price ? [{ label: null, price: item.price }] : [];
}

function searchableText(item: MenuItemData, lang: Lang, categoryText = ""): string {
  return norm(
    [
      categoryText,
      localized(item.name, lang).text,
      localized(item.description, lang).text,
      item.group ? localized(item.group, lang).text : "",
      item.note ? localized(item.note, lang).text : "",
      ...priceLines(item).map((line) => (line.label ? localized(line.label, lang).text : "")),
    ].join(" "),
  );
}

function Item({
  item,
  lang,
  headingLevel,
}: {
  item: MenuItemData;
  lang: Lang;
  headingLevel: "h3" | "h4";
}) {
  const Heading = headingLevel;
  const name = localized(item.name, lang);
  const desc = localized(item.description, lang);
  const note = item.note ? localized(item.note, lang) : null;
  const prices = priceLines(item);
  const hasPriceLabels = prices.length > 1 || Boolean(prices[0]?.label);
  // Only explicit, café-verified `true` flags are ever shown. null (= unverified) renders nothing.
  const tags = [
    item.diet.vegan && t(lang, "diet_vegan"),
    item.diet.vegetarian && t(lang, "diet_vegetarian"),
    item.diet.halal && t(lang, "diet_halal"),
  ].filter(Boolean) as string[];

  return (
    <li className={item.available ? "kmenu-dish" : "kmenu-dish off"}>
      <div className="kmenu-dish-main">
        <Heading className="kmenu-dish-name" lang={name.lang}>
          {name.text}
        </Heading>
        {desc.text && (
          <p className="kmenu-dish-desc" lang={desc.lang}>
            {desc.text}
          </p>
        )}
        {(!item.available || tags.length > 0 || (item.allergens && item.allergens.length > 0)) && (
          <p className="kmenu-dish-tags">
            {!item.available && <span className="badge warn">{t(lang, "unavailable")}</span>}
            {tags.map((tag) => (
              <span key={tag} className="badge">
                {tag}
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
      <div className="kmenu-dish-side">
        {prices.length > 0 &&
          (hasPriceLabels ? (
            <div className="kmenu-price-list" role="group" aria-label={t(lang, "menu_prices")}>
              {prices.map((line, index) => {
                const label = line.label ? localized(line.label, lang) : null;
                return (
                  <span key={`${line.price}-${index}`} className="kmenu-price-option">
                    {label && (
                      <span className="kmenu-price-label" lang={label.lang}>
                        {label.text}
                      </span>
                    )}
                    <span className="kmenu-price">{formatPrice(line.price, lang)}</span>
                  </span>
                );
              })}
            </div>
          ) : (
            <span className="kmenu-price">{formatPrice(prices[0].price, lang)}</span>
          ))}
        {note?.text && (
          <p className="kmenu-dish-note" lang={note.lang}>
            {note.text}
          </p>
        )}
      </div>
    </li>
  );
}

interface DishGroup {
  key: string;
  label: Localized | null;
  items: MenuItemData[];
}

function groupDishes(items: MenuItemData[]): DishGroup[] {
  const groups: DishGroup[] = [];
  for (const item of items) {
    const key = item.group ? `${item.group.de}\u0000${item.group.en}` : "";
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(item);
    else groups.push({ key, label: item.group ?? null, items: [item] });
  }
  return groups;
}

function scrollBehavior(): ScrollBehavior {
  return matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function jumpToAnchor(target: HTMLElement) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  target.scrollIntoView({ block: "start" });
  root.style.scrollBehavior = previous;
}

function jumpToY(top: number) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, top);
  root.style.scrollBehavior = previous;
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
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const firstQueryRender = useRef(true);

  // Keep sticky offsets and anchor scroll padding in sync with the real header
  // and toolbar heights (they change slightly across breakpoints).
  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>(".site-header");
    const tools = toolsRef.current;
    if (!tools) return;
    const update = () => {
      const headerH = header ? Math.round(header.getBoundingClientRect().height) : 0;
      const toolsH = Math.round(tools.getBoundingClientRect().height);
      root.style.setProperty("--km-header-h", `${headerH}px`);
      root.style.setProperty("--km-tools-h", `${toolsH}px`);
      root.style.setProperty("--km-scroll-pad", `${headerH + toolsH}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    if (header) observer.observe(header);
    observer.observe(tools);
    const frame = requestAnimationFrame(() => {
      if (!location.hash) return;
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) jumpToAnchor(target);
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.style.removeProperty("--km-header-h");
      root.style.removeProperty("--km-tools-h");
      root.style.removeProperty("--km-scroll-pad");
    };
  }, []);

  useEffect(() => {
    if (!pendingSlug) return;
    const frame = requestAnimationFrame(() => {
      history.replaceState(null, "", `#${pendingSlug}`);
      document.getElementById(pendingSlug)?.scrollIntoView({
        behavior: scrollBehavior(),
        block: "start",
      });
      setPendingSlug(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [pendingSlug]);

  // When a search or clear changes the results while the visitor is deep in
  // the menu, bring the sticky toolbar and the top of the results back into
  // view instead of leaving them stranded at the (clamped) bottom of the page.
  useEffect(() => {
    if (firstQueryRender.current) {
      firstQueryRender.current = false;
      return;
    }
    const body = bodyRef.current;
    if (!body) return;
    const headerH = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
    const targetY = window.scrollY + body.getBoundingClientRect().top - headerH;
    if (window.scrollY > targetY + 1) jumpToY(targetY);
  }, [q]);

  const filtered = useMemo(() => {
    const query = norm(q.trim()).replace(/\s+/g, " ");
    if (!query) return MENU_CATEGORIES;
    const escaped = escapeRegExp(query);
    // Match at a word edge: "Lassi" should not pull in "Klassisch", while
    // "soße" should still find "Tomatensoße" (suffix of a compound word).
    const wordEdge = new RegExp(`(^|[^a-z0-9])${escaped}|${escaped}(?=$|[^a-z0-9])`);
    const collect = (matches: (text: string) => boolean) =>
      MENU_CATEGORIES.map((category) => {
        const categoryText = `${localized(category.name, lang).text} ${localized(category.note, lang).text}`;
        return {
          ...category,
          items: category.items.filter((item) => matches(searchableText(item, lang, categoryText))),
        };
      }).filter((category) => category.items.length);
    // Prefer word-edge matches; only when nothing matches, fall back to a
    // plain substring search for partial words inside compounds.
    const edgeMatches = collect((text) => wordEdge.test(text));
    return edgeMatches.length ? edgeMatches : collect((text) => text.includes(query));
  }, [q, lang]);

  const tel = phone.replace(/[^+\d]/g, "");
  const filteredCount = filtered.reduce((total, category) => total + category.items.length, 0);
  const totalItems = MENU_CATEGORIES.reduce((total, category) => total + category.items.length, 0);
  const categoryCount = String(MENU_CATEGORIES.length).padStart(2, "0");

  const jumpToCategory = (event: { preventDefault: () => void }, slug: string) => {
    event.preventDefault();
    setPendingSlug(slug);
    if (!filtered.some((category) => category.slug === slug)) setQ("");
  };

  return (
    <div className="kmenu">
      <header className="kmenu-mast">
        <div className="wrap kmenu-mast-grid">
          <div className="kmenu-mast-copy">
            <p className="kmenu-overline">
              KANNVA / {city} · {street}
            </p>
            <h1>{t(lang, "menu_title")}</h1>
            <p className="kmenu-address">
              {street}, {city}
            </p>
            <div className="kmenu-mast-meta" aria-label={t(lang, "menu_overview")}>
              <span>
                <b>{MENU_CATEGORIES.length}</b>
                {t(lang, "menu_cats")}
              </span>
              <span>
                <b>{totalItems}</b>
                {t(lang, "cats_items")}
              </span>
              {MENU_HALAL_CERTIFIED && (
                <span className="kmenu-halal">
                  <b aria-hidden="true">✓</b>
                  {t(lang, "menu_halal")}
                </span>
              )}
            </div>
          </div>
          <figure>
            <Photo p={PHOTOS.pizzaWindow} lang={lang} sizes="(max-width: 760px) 100vw, 42vw" ratio="5/4" eager />
          </figure>
        </div>
      </header>

      <div className="wrap kmenu-body" ref={bodyRef}>
        <div className="kmenu-tools" ref={toolsRef}>
          <div className="kmenu-tools-top">
            <span className="kmenu-tools-kicker">{t(lang, "menu_kicker")}</span>
            <div className="kmenu-search">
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
                <button
                  type="button"
                  className="kmenu-clear"
                  onClick={() => setQ("")}
                  aria-label={t(lang, "menu_clear")}
                >
                  ×
                </button>
              )}
            </div>
            <span className="kmenu-tools-count">
              {filteredCount} {t(lang, filteredCount === 1 ? "menu_entries_one" : "menu_entries")}
            </span>
          </div>
          <nav className="kmenu-chips" aria-label={t(lang, "menu_cats")}>
            {MENU_CATEGORIES.map((category) => (
              <a key={category.id} href={`#${category.slug}`} onClick={(e) => jumpToCategory(e, category.slug)}>
                <span aria-hidden="true" className="kmenu-emoji">{categoryEmoji(category.slug)}</span>
                {localized(category.name, lang).text}
              </a>
            ))}
          </nav>
        </div>

        <p className="sr" role="status" aria-live="polite">
          {q ? `${filteredCount} ${t(lang, filteredCount === 1 ? "cats_items_one" : "cats_items")}` : ""}
        </p>

        {filtered.length === 0 ? (
          <div className="kmenu-empty">
            <p className="kmenu-empty-index" aria-hidden="true">
              00 / 00
            </p>
            <h2>{t(lang, "menu_empty")}</h2>
            <p>{t(lang, "menu_empty_hint")}</p>
            <button className="btn" onClick={() => setQ("")}>
              {t(lang, "menu_clear")}
            </button>
          </div>
        ) : (
          filtered.map((category) => {
            const categoryName = localized(category.name, lang);
            const categoryNote = localized(category.note, lang);
            const index = MENU_CATEGORIES.findIndex((x) => x.id === category.id);
            const groups = groupDishes(category.items);
            const grouped = groups.some((group) => group.label);
            return (
              <section key={category.id} id={category.slug} className="kmenu-cat" aria-labelledby={`h-${category.slug}`}>
                <header className="kmenu-cat-head">
                  <p className="kmenu-cat-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                    <span> / {categoryCount}</span>
                  </p>
                  <h2 id={`h-${category.slug}`} lang={categoryName.lang}>
                    <span aria-hidden="true" className="kmenu-emoji kmenu-emoji-lg">
                      {categoryEmoji(category.slug)}
                    </span>
                    {categoryName.text}
                  </h2>
                  {categoryNote.text && (
                    <p className="kmenu-cat-note" lang={categoryNote.lang}>
                      {categoryNote.text}
                    </p>
                  )}
                </header>
                <div className="kmenu-cat-body">
                  {groups.map((group, groupIndex) => {
                    const groupName = group.label ? localized(group.label, lang) : null;
                    return (
                      <div className="kmenu-group" key={`${group.key || "all"}-${groupIndex}`}>
                        {groupName?.text && (
                          <h3 className="kmenu-group-title" lang={groupName.lang}>
                            <span>{groupName.text}</span>
                          </h3>
                        )}
                        <ul className="kmenu-dishes">
                          {group.items.map((item) => (
                            <Item key={item.id} item={item} lang={lang} headingLevel={grouped ? "h4" : "h3"} />
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })
        )}

        <aside id="allergene" className="kmenu-allergen">
          <div className="kmenu-allergen-copy">
            <p className="kmenu-allergen-title">{t(lang, "allergens")}</p>
            <p>{t(lang, "allergen_note")}</p>
          </div>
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
