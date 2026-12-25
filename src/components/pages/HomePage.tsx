import Link from "next/link";
import { MENU_HALAL_CERTIFIED } from "@/content/menu";
import { SITE } from "@/content/site";
import { t } from "@/lib/i18n";
import { PHOTOS } from "@/lib/photos";
import { localizedPath } from "@/lib/routes";
import { cafeJsonLd } from "@/lib/structured-data";
import type { Lang } from "@/lib/types";
import CoverOpenStatus from "../CoverOpenStatus";
import { Photo } from "../Photo";

export default function HomePage({ lang }: { lang: Lang }) {
  const de = lang === "de";
  const jsonLd = JSON.stringify(cafeJsonLd()).replace(/</g, "\\u003c");

  return (
    <div className="kv-home">
      <script
        type="application/ld+json"
        id="ld-json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <section className="kv-cover" aria-labelledby="kv-cover-title">
        <div className="kv-cover-copy">
          <p className="kv-eyebrow">
            <span /> KANNVA CAFÉ <i /> BERLIN
          </p>
          <h1 id="kv-cover-title">{t(lang, "hero_title")}</h1>
          <p className="kv-cover-deck">{t(lang, "hero_sub")}</p>
          <div className="kv-cover-actions">
            <Link className="kv-button kv-button-green" href={localizedPath(lang, "menu")}>
              {t(lang, "hero_cta1")} <span>↗</span>
            </Link>
            <Link className="kv-link" href={localizedPath(lang, "contact")}>
              {t(lang, "hero_cta2")} <span>↗</span>
            </Link>
          </div>
          <div className="kv-cover-foot">
            <span>{SITE.address.street}</span>
            <span>
              {SITE.address.postal_code} {SITE.address.city}
            </span>
            <CoverOpenStatus lang={lang} openingHours={SITE.openingHours} exceptions={SITE.exceptions} />
            {MENU_HALAL_CERTIFIED && (
              <span className="kv-halal">
                <b aria-hidden="true">✓</b> {t(lang, "menu_halal")}
              </span>
            )}
          </div>
        </div>

        <div className="kv-cover-art" aria-label={lang === "de" ? "Einblicke in KannVa" : "A glimpse of KannVa"}>
          <div className="kv-cover-green-block" />
          <figure className="kv-cover-main-photo">
            <Photo p={PHOTOS.interior} lang={lang} sizes="(max-width: 760px) 88vw, 48vw" ratio="4/5" decorative eager />
            <figcaption>
              <span>01</span>
              <span>KANNVA / BERLIN</span>
            </figcaption>
          </figure>
          <figure className="kv-cover-small-photo">
            <Photo p={PHOTOS.pizzaSesame} lang={lang} sizes="(max-width: 760px) 35vw, 17vw" ratio="1/1" decorative />
          </figure>
          <div className="kv-cover-seal" aria-hidden="true">
            <span>KANNVA</span>
            <b>CAFÉ</b>
            <i>IN</i>
            <span>BERLIN</span>
          </div>
          <span className="kv-cover-side-note" aria-hidden="true">
            {de ? "EIN ORT ZUM VERWEILEN ·  BERLIN" : "A PLACE TO PAUSE ·  BERLIN"}
          </span>
        </div>
        <div className="kv-cover-bottomline">
          <span>KANNVA / BERLIN</span>
          <span>{de ? "GUTE DINGE, IN RUHE GENOSSEN" : "GOOD THINGS, TAKEN SLOWLY"}</span>
          <span>01 — 04</span>
        </div>
      </section>

      <section className="kv-manifesto">
        <div className="wrap kv-manifesto-inner">
          <p className="kv-eyebrow">
            <span /> {de ? "01 / WILLKOMMEN BEI KANNVA" : "01 / WELCOME TO KANNVA"}
          </p>
          <div className="kv-manifesto-copy">
            <h2>{t(lang, "home_inside_h")}</h2>
            <p>
              {t(lang, "home_inside_p")} {t(lang, "about_intro")}
            </p>
            <Link className="kv-link kv-link-light" href={localizedPath(lang, "about")}>
              {t(lang, "nav_about")} <span>↗</span>
            </Link>
          </div>
          <span className="kv-manifesto-mark" aria-hidden="true">
            K.
          </span>
        </div>
      </section>

      <section className="kv-atmosphere wrap">
        <div className="kv-atmosphere-heading">
          <p className="kv-eyebrow">
            <span /> {de ? "02 / DAS KANNVA-GEFÜHL" : "02 / THE KANNVA FEELING"}
          </p>
          <h2>
            {lang === "de" ? (
              <>
                Ein Blick.
                <br />
                <em>Viele Details.</em>
              </>
            ) : (
              <>
                A closer look.
                <br />
                <em>A different feeling.</em>
              </>
            )}
          </h2>
          <p>{t(lang, "about_intro")}</p>
          <Link className="kv-link" href={localizedPath(lang, "gallery")}>
            {t(lang, "nav_gallery")} <span>↗</span>
          </Link>
        </div>
        <div className="kv-atmosphere-collage">
          <figure className="kv-atmosphere-large">
            <Photo p={PHOTOS.coffeeCorner} lang={lang} sizes="(max-width: 760px) 75vw, 37vw" ratio="4/5" />
            <figcaption>
              <span>02</span>
              <span>{de ? "DIE KLEINEN DETAILS" : "THE LITTLE DETAILS"}</span>
            </figcaption>
          </figure>
          <figure className="kv-atmosphere-small">
            <Photo p={PHOTOS.counterWall} lang={lang} sizes="(max-width: 760px) 45vw, 22vw" ratio="5/4" />
          </figure>
          <span className="kv-atmosphere-caption">
            {de ? "EIN AUGENBLICK, GANZ FÜR SICH" : "A MOMENT, IN ITS OWN TIME"}
          </span>
        </div>
      </section>

      <section className="kv-menu-feature">
        <div className="wrap kv-menu-feature-inner">
          <figure className="kv-menu-feature-photo">
            <Photo p={PHOTOS.displayCase} lang={lang} sizes="(max-width: 760px) 90vw, 48vw" ratio="5/4" />
            <figcaption>
              03 <span>{de ? "AUS DER KARTE" : "FROM THE MENU"}</span>
            </figcaption>
          </figure>
          <div className="kv-menu-feature-copy">
            <p className="kv-eyebrow">
              <span /> {de ? "03 / AUS UNSERER KÜCHE" : "03 / FROM OUR KITCHEN"}
            </p>
            <h2>{t(lang, "featured_title")}</h2>
            <p>{t(lang, "band_p")}</p>
            <Link className="kv-button kv-button-cream" href={localizedPath(lang, "menu")}>
              {t(lang, "all_menu")} <span>↗</span>
            </Link>
            <span className="kv-menu-feature-note">
              {lang === "de" ? "ENTDECKE DIE KARTE" : "EXPLORE THE MENU"}
            </span>
          </div>
        </div>
      </section>

      <section className="kv-visit">
        <div className="wrap kv-visit-inner">
          <div>
            <p className="kv-eyebrow">
              <span /> {de ? "04 / FINDE UNS" : "04 / FIND US"}
            </p>
            <h2>{t(lang, "visit_title")}</h2>
            <p className="kv-visit-address">
              {SITE.address.street}
              <br />
              {SITE.address.postal_code} {SITE.address.city}
            </p>
          </div>
          <div className="kv-visit-action">
            <Link className="kv-button kv-button-green" href={localizedPath(lang, "contact")}>
              {t(lang, "nav_contact")} <span>↗</span>
            </Link>
            <Link className="kv-link" href={localizedPath(lang, "gallery")}>
              {t(lang, "nav_gallery")} <span>↗</span>
            </Link>
          </div>
          <span className="kv-visit-watermark" aria-hidden="true">
            K
          </span>
        </div>
      </section>
    </div>
  );
}
