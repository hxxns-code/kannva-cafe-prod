import Link from "next/link";
import { SITE } from "@/content/site";
import { DATE_LOCALE, DAY_NAMES, t } from "@/lib/i18n";
import { localizedPath } from "@/lib/routes";
import { DAYS, type Lang } from "@/lib/types";

function formatExceptionDate(date: string, lang: Lang): string {
  return new Intl.DateTimeFormat(DATE_LOCALE[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export default function ContactPage({ lang }: { lang: Lang }) {
  const s = SITE;
  const tel = s.phone.replace(/[^+\d]/g, "");

  return (
    <div className="contact-editorial">
      <header className="wrap contact-editorial-head">
        <p className="editorial-overline">
          KANNVA / {s.address.city} · {s.address.street}
        </p>
        <h1>{t(lang, "contact_title")}</h1>
        <p>
          {lang === "de"
            ? "Alle wichtigen Informationen für Ihren Besuch – übersichtlich an einem Ort."
            : "Everything you need for your visit, clearly set out in one place."}
        </p>
      </header>

      <div className="wrap contact-editorial-grid">
        <section className="contact-primary" aria-labelledby="contact-address">
          <p className="editorial-overline">{lang === "de" ? "IHR WEG ZU UNS" : "FIND YOUR WAY"}</p>
          <h2 id="contact-address">{t(lang, "address")}</h2>
          <address className="contact-address">
            <strong>{s.name}</strong>
            <span>{s.address.street}</span>
            <span>
              {s.address.postal_code} {s.address.city}
            </span>
          </address>
          {s.mapsUrl && (
            <a
              className="editorial-button dark contact-directions"
              href={s.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(lang, "directions")} <span>↗</span>
            </a>
          )}
          <p>
            <Link className="editorial-underlink" href={localizedPath(lang, "reservation")}>
              {t(lang, "nav_reserve")} ↗
            </Link>
          </p>
          <div className="contact-direct">
            {s.phone && (
              <div>
                <span>{t(lang, "phone")}</span>
                <a href={`tel:${tel}`}>{s.phone}</a>
              </div>
            )}
            {s.email && (
              <div>
                <span>{t(lang, "email")}</span>
                <a href={`mailto:${s.email}`}>{s.email}</a>
              </div>
            )}
            {(s.instagramUrl || s.facebookUrl) && (
              <div>
                <span>{t(lang, "follow")}</span>
                <p className="social">
                  {s.instagramUrl && (
                    <a href={s.instagramUrl} target="_blank" rel="noopener noreferrer">
                      Instagram ↗
                    </a>
                  )}
                  {s.facebookUrl && (
                    <a href={s.facebookUrl} target="_blank" rel="noopener noreferrer">
                      Facebook ↗
                    </a>
                  )}
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="contact-hours" aria-labelledby="contact-hours-heading">
          <p className="editorial-overline">{lang === "de" ? "GUT ZU WISSEN" : "PLAN YOUR VISIT"}</p>
          <h2 id="contact-hours-heading">{t(lang, "hours")}</h2>
          <dl className="contact-hours-list">
            {DAYS.map((d, i) => {
              const h = s.openingHours[d];
              return (
                <div key={d}>
                  <dt>{DAY_NAMES[lang][i]}</dt>
                  <dd>{h.closed || !h.open ? t(lang, "closed") : `${h.open}–${h.close}`}</dd>
                </div>
              );
            })}
          </dl>
          {s.exceptions.length > 0 && (
            <div className="contact-exceptions">
              <h3>{t(lang, "closures")}</h3>
              <dl className="contact-hours-list">
                {s.exceptions.map((e) => (
                  <div key={e.date}>
                    <dt>{formatExceptionDate(e.date, lang)}</dt>
                    <dd>
                      {e.closed ? t(lang, "closed") : `${e.open}–${e.close}`}
                      {e.note[lang] ? ` · ${e.note[lang]}` : ""}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <p className="contact-hours-note">{t(lang, "visit_note")}</p>
        </section>
      </div>
    </div>
  );
}
