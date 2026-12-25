import Link from "next/link";
import { withBasePath } from "@/lib/base-path";
import { t } from "@/lib/i18n";
import { localizedPath } from "@/lib/routes";
import { DAYS, type Lang, type ShellData } from "@/lib/types";

function HoursCompact({ lang, openingHours }: { lang: Lang; openingHours: ShellData["openingHours"] }) {
  const vals = DAYS.map((d) => openingHours[d]);
  const same =
    vals.length === 7 &&
    vals.every((h) => !h.closed && h.open === vals[0].open && h.close === vals[0].close);

  if (same) {
    return (
      <p>
        {t(lang, "hours_daily")} {vals[0].open}–{vals[0].close}
      </p>
    );
  }
  return <Link href={localizedPath(lang, "contact")}>{t(lang, "hours_all")}</Link>;
}

/** Footer. `site` is passed in by the server-side layout (keeps this component usable from client code). */
export default function Footer({ lang, site }: { lang: Lang; site: ShellData }) {
  const s = site;
  const tel = s.phone.replace(/[^+\d]/g, "");

  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <img className="foot-logo" src={withBasePath("/logo-gold.svg")} alt="KannVa Café & Coffee House" width={135} height={64} />
          <p className="muted">{t(lang, "footer_intro")}</p>
          {(s.instagramUrl || s.facebookUrl) && (
            <p className="social">
              {s.instagramUrl && (
                <a href={s.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              )}
              {s.facebookUrl && (
                <a href={s.facebookUrl} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              )}
            </p>
          )}
        </div>
        <div>
          <h2 className="foot-h">{t(lang, "visit_title")}</h2>
          <address>
            {s.address.street}
            <br />
            {s.address.postal_code} {s.address.city}
            <br />
            {s.phone && <a href={`tel:${tel}`}>{s.phone}</a>}
            <br />
            {s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}
          </address>
        </div>
        <div>
          <h2 className="foot-h">{t(lang, "hours")}</h2>
          <HoursCompact lang={lang} openingHours={s.openingHours} />
        </div>
        <nav aria-label={t(lang, "footer_nav")}>
          <Link href={localizedPath(lang, "menu")}>{t(lang, "nav_menu")}</Link>
          <Link href={localizedPath(lang, "gallery")}>{t(lang, "nav_gallery")}</Link>
          <Link href={localizedPath(lang, "contact")}>{t(lang, "nav_contact")}</Link>
          <Link href={localizedPath(lang, "reservation")}>{t(lang, "nav_reserve")}</Link>
          <Link href={localizedPath(lang, "impressum")}>{t(lang, "impressum")}</Link>
          <Link href={localizedPath(lang, "datenschutz")}>{t(lang, "privacy")}</Link>
          <Link href={localizedPath(lang, "menu", "#allergene")}>{t(lang, "allergens")}</Link>
        </nav>
      </div>
    </footer>
  );
}
