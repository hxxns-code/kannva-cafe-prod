import Link from "next/link";
import { SITE } from "@/content/site";
import { t } from "@/lib/i18n";
import { PHOTOS } from "@/lib/photos";
import { localizedPath } from "@/lib/routes";
import type { Lang } from "@/lib/types";
import EagerImage from "../EagerImage";
import { Photo } from "../Photo";

function paragraphsOf(text: string): string[] {
  return text
    ? text
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];
}

export default function AboutPage({ lang }: { lang: Lang }) {
  const photos = SITE.aboutImages;
  const paragraphs = paragraphsOf(SITE.about[lang]);
  const leadPhoto = photos[0];
  const supportingPhoto = photos[1];

  return (
    <div className="editorial-page about-editorial">
      <header className="about-opening">
        <div className="wrap about-opening-inner">
          <p className="editorial-overline">
            KANNVA / {SITE.address.city} · {SITE.address.street}
          </p>
          <h1>{t(lang, "about_h1")}</h1>
          <p className="about-opening-intro">{t(lang, "about_intro")}</p>
          <span className="about-opening-index" aria-hidden="true">
            01 — {lang === "de" ? "ÜBER KANNVA" : "ABOUT KANNVA"}
          </span>
        </div>
      </header>

      <section className="about-story wrap" aria-labelledby="about-story-title">
        <figure className="about-story-image">
          {leadPhoto ? (
            <EagerImage
              src={leadPhoto.url}
              srcSet={leadPhoto.srcSet}
              sizes="(max-width: 760px) 100vw, 58vw"
              alt={leadPhoto.alt[lang]}
              width={leadPhoto.width}
              height={leadPhoto.height}
            />
          ) : (
            <Photo p={PHOTOS.interior} lang={lang} sizes="(max-width: 760px) 100vw, 58vw" ratio="5/4" eager />
          )}
          <figcaption>{leadPhoto ? leadPhoto.alt[lang] : PHOTOS.interior.alt[lang]}</figcaption>
        </figure>
        <div className="about-story-copy">
          <p className="editorial-overline">01 / {t(lang, "about_story_h")}</p>
          <h2 id="about-story-title">{t(lang, "about_story_h")}</h2>
          {paragraphs.length > 0 ? (
            paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))
          ) : (
            <p>{t(lang, "about_missing")}</p>
          )}
        </div>
      </section>

      {supportingPhoto && (
        <section
          className="about-detail wrap"
          aria-label={lang === "de" ? "Weitere Eindrücke aus KannVa" : "More from KannVa"}
        >
          <div className="about-detail-copy">
            <p className="editorial-overline">
              02 / {lang === "de" ? "EIN WEITERER EINBLICK" : "ANOTHER PERSPECTIVE"}
            </p>
            <h2>{t(lang, "about_visual_h")}</h2>
            <Link className="editorial-underlink" href={localizedPath(lang, "gallery")}>
              {t(lang, "nav_gallery")} <span>↗</span>
            </Link>
          </div>
          <figure>
            <img
              src={supportingPhoto.url}
              srcSet={supportingPhoto.srcSet}
              sizes="(max-width: 760px) 100vw, 64vw"
              alt={supportingPhoto.alt[lang]}
              width={supportingPhoto.width}
              height={supportingPhoto.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{supportingPhoto.alt[lang]}</figcaption>
          </figure>
        </section>
      )}

      <section className="about-visit">
        <div className="wrap about-visit-inner">
          <div>
            <p className="editorial-overline">02 / {t(lang, "visit_title")}</p>
            <h2>{t(lang, "about_close_h")}</h2>
            <address>
              {SITE.address.street}
              <br />
              {SITE.address.postal_code} {SITE.address.city}
            </address>
          </div>
          <div className="editorial-visit-actions">
            {SITE.mapsUrl && (
              <a
                className="editorial-button light"
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(lang, "directions")} ↗
              </a>
            )}
            <Link className="editorial-underlink light-link" href={localizedPath(lang, "contact")}>
              {t(lang, "nav_contact")} ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
