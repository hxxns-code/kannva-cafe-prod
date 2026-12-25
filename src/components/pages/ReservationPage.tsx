import { SITE } from "@/content/site";
import { DAY_NAMES, t } from "@/lib/i18n";
import { DAYS, type Lang } from "@/lib/types";

/**
 * Static reservation information: online booking has been removed, so the
 * page gives clear phone-first instructions, contact details and opening hours.
 */
export default function ReservationPage({ lang }: { lang: Lang }) {
  const s = SITE;
  const tel = s.phone.replace(/[^+\d]/g, "");

  return (
    <div className="contact-editorial">
      <header className="wrap contact-editorial-head">
        <p className="editorial-overline">
          KANNVA / {s.address.city} · {s.address.street}
        </p>
        <h1>{t(lang, "bk_title")}</h1>
        <p>{t(lang, "reserve_lead")}</p>
      </header>

      <div className="wrap contact-editorial-grid">
        <section className="contact-primary" aria-labelledby="reserve-phone">
          <p className="editorial-overline">{t(lang, "reserve_contact_overline")}</p>
          <h2 id="reserve-phone">{t(lang, "reserve_how")}</h2>
          <address className="contact-address">
            <strong>{s.name}</strong>
            <span>{s.address.street}</span>
            <span>
              {s.address.postal_code} {s.address.city}
            </span>
          </address>
          {tel && (
            <a className="editorial-button dark contact-directions" href={`tel:${tel}`}>
              {t(lang, "call")}: {s.phone} <span>↗</span>
            </a>
          )}
          <p className="notice">{t(lang, "reserve_ready")}</p>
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
          </div>
          <p>{t(lang, "reserve_group")}</p>
        </section>

        <section className="contact-hours" aria-labelledby="reserve-hours-heading">
          <p className="editorial-overline">{t(lang, "reserve_hours_overline")}</p>
          <h2 id="reserve-hours-heading">{t(lang, "hours")}</h2>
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
          <p className="contact-hours-note">{t(lang, "visit_note")}</p>
        </section>
      </div>
    </div>
  );
}
