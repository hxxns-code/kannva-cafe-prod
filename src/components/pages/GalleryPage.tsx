import Link from "next/link";
import { SITE } from "@/content/site";
import { t } from "@/lib/i18n";
import { PHOTOS } from "@/lib/photos";
import { localizedPath } from "@/lib/routes";
import type { Lang } from "@/lib/types";
import EagerImage from "../EagerImage";
import { Photo } from "../Photo";

/** Displayed width of the three alternating gallery frames (mobile / desktop), matching globals.css. */
const FRAME_SIZES = [
  "(max-width: 760px) 100vw, 52vw",
  "(max-width: 760px) 50vw, 36vw",
  "(max-width: 760px) 100vw, 68vw",
];

export default function GalleryPage({ lang }: { lang: Lang }) {
  const ownerPhotos = SITE.aboutImages;
  const hasOwnerPhotos = ownerPhotos.length > 0;
  const isGerman = lang === "de";

  return (
    <div className="editorial-page gallery-essay">
      <header className="gallery-essay-head">
        <div className="gallery-essay-head-inner">
          <p className="editorial-overline">
            KANNVA / BERLIN <span>—</span> {isGerman ? "EIN FOTOGRAFISCHES PORTRÄT" : "A PHOTOGRAPHIC PORTRAIT"}
          </p>
          <h1>
            {isGerman ? (
              <>
                Ein Besuch,
                <br />
                <em>in seinen Details.</em>
              </>
            ) : (
              <>
                A visit,
                <br />
                <em>in its details.</em>
              </>
            )}
          </h1>
          <div className="gallery-essay-deck">
            <span>01 — {isGerman ? "BEOBACHTEN" : "TAKE A CLOSER LOOK"}</span>
            <p>
              {isGerman
                ? "Kein Katalog, keine Checkliste. Ein kleines Porträt von KannVa – erzählt durch die Bilder und Details, die hier festgehalten wurden."
                : "Not a catalogue, not a checklist. A small portrait of KannVa, told through the images and details captured here."}
            </p>
          </div>
        </div>
        <span className="gallery-essay-side" aria-hidden="true">
          {SITE.address.street
            ? `${SITE.address.street} · ${SITE.address.postal_code} ${SITE.address.city}`
            : "KANNVA · BERLIN"}
        </span>
      </header>

      {hasOwnerPhotos ? (
        <div className="gallery-essay-content">
          <section className="gallery-essay-opening" aria-label={isGerman ? "Der erste Eindruck" : "First impression"}>
            <figure className="gallery-essay-lead">
              <EagerImage
                src={ownerPhotos[0].url}
                srcSet={ownerPhotos[0].srcSet}
                sizes="(max-width: 760px) 100vw, 70vw"
                alt={ownerPhotos[0].alt[lang]}
                width={ownerPhotos[0].width}
                height={ownerPhotos[0].height}
              />
              <figcaption>
                <span>01 / {isGerman ? "DER ERSTE EINDRUCK" : "FIRST IMPRESSION"}</span>
                <span>{ownerPhotos[0].alt[lang]}</span>
              </figcaption>
            </figure>
            <div className="gallery-essay-opening-note">
              <span className="gallery-essay-number">01</span>
              <p className="editorial-overline">{isGerman ? "EIN ORT ZUM ANKOMMEN" : "A PLACE TO ARRIVE"}</p>
              <h2>{isGerman ? "Nimm dir einen Moment." : "Take a moment."}</h2>
              <p>
                {isGerman
                  ? "Ein Raum erschließt sich nicht auf einmal. Es sind die Perspektiven, das Licht und die kleinen Einzelheiten, die nach und nach ein Bild ergeben."
                  : "A place does not reveal itself all at once. It is the perspectives, the light and the small details that gradually form the picture."}
              </p>
            </div>
          </section>

          {ownerPhotos.length > 1 && (
            <>
              <div className="gallery-essay-interlude">
                <span>02 — {isGerman ? "DIE EINZELHEITEN" : "THE DETAILS"}</span>
                <p>
                  {isGerman
                    ? "Geh näher heran. Jede Aufnahme hält einen anderen Ausschnitt desselben Ortes fest."
                    : "Look a little closer. Each frame holds a different fragment of the same place."}
                </p>
              </div>
              <section
                className="gallery-essay-sequence"
                aria-label={isGerman ? "Weitere Eindrücke aus KannVa" : "More impressions of KannVa"}
              >
                {ownerPhotos.slice(1).map((photo, i) => {
                  const number = String(i + 2).padStart(2, "0");
                  return (
                    <figure className={`gallery-essay-frame gallery-essay-frame-${i % 3}`} key={photo.url}>
                      <span className="gallery-essay-frame-number">{number}</span>
                      <img
                        src={photo.url}
                        srcSet={photo.srcSet}
                        sizes={FRAME_SIZES[i % 3]}
                        alt={photo.alt[lang]}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption>
                        <span>
                          {number} / {isGerman ? "EIN DETAIL" : "A DETAIL"}
                        </span>
                        {photo.alt[lang]}
                      </figcaption>
                    </figure>
                  );
                })}
              </section>
            </>
          )}
        </div>
      ) : (
        <div className="gallery-essay-content gallery-essay-generated">
          <section className="gallery-essay-opening">
            <figure className="gallery-essay-lead">
              <Photo p={PHOTOS.interior} lang={lang} sizes="(max-width: 760px) 100vw, 72vw" ratio="16/10" eager />
              <figcaption>
                <span>01 / {isGerman ? "DER RAUM" : "THE ROOM"}</span>
                <span>{PHOTOS.interior.alt[lang]}</span>
              </figcaption>
            </figure>
            <div className="gallery-essay-opening-note">
              <span className="gallery-essay-number">01</span>
              <p className="editorial-overline">{isGerman ? "ANKOMMEN" : "ARRIVING"}</p>
              <h2>{isGerman ? "Nimm dir einen Moment." : "Take a moment."}</h2>
              <p>
                {isGerman
                  ? "Ein erster Blick auf den Raum, das Licht und die Details, die den Ort prägen."
                  : "A first look at the room, the light and the details that shape the space."}
              </p>
            </div>
          </section>
          <div className="gallery-essay-interlude">
            <span>02 — {isGerman ? "DIE EINZELHEITEN" : "THE DETAILS"}</span>
            <p>
              {isGerman
                ? "Vom Tresen bis zum Tisch: verschiedene Ausschnitte eines Besuchs."
                : "From the counter to the table: different fragments of a visit."}
            </p>
          </div>
          <section
            className="gallery-essay-sequence"
            aria-label={isGerman ? "Weitere Eindrücke" : "More impressions"}
          >
            {[PHOTOS.counterWall, PHOTOS.coffeeCorner, PHOTOS.displayCase, PHOTOS.pizzaWindow, PHOTOS.pizzaSesame].map(
              (photo, i) => {
                const number = String(i + 2).padStart(2, "0");
                return (
                  <figure className={`gallery-essay-frame gallery-essay-frame-${i % 3}`} key={photo.id}>
                    <span className="gallery-essay-frame-number">{number}</span>
                    <Photo p={photo} lang={lang} sizes="(max-width: 760px) 100vw, 50vw" />
                    <figcaption>
                      <span>
                        {number} / {isGerman ? "EIN DETAIL" : "A DETAIL"}
                      </span>
                      {photo.alt[lang]}
                    </figcaption>
                  </figure>
                );
              },
            )}
          </section>
          <p className="gallery-essay-note">
            {isGerman
              ? "Die Bildwelt zeigt inszenierte Motive und ist kein dokumentarischer Nachweis der tatsächlichen Speisen oder Räumlichkeiten."
              : "These are styled visual images, not documentary photographs verifying the actual dishes or premises."}
          </p>
        </div>
      )}

      <section className="gallery-essay-close">
        <p className="editorial-overline">{isGerman ? "DER NÄCHSTE SCHRITT" : "THE NEXT CHAPTER"}</p>
        <h2>
          {isGerman ? (
            <>
              Jetzt fehlt nur noch
              <br />
              <em>ein Platz am Tisch.</em>
            </>
          ) : (
            <>
              All that&apos;s missing
              <br />
              <em>is a place at the table.</em>
            </>
          )}
        </h2>
        <Link className="editorial-button dark" href={localizedPath(lang, "menu")}>
          {t(lang, "gal_menu")} <span>↗</span>
        </Link>
      </section>
    </div>
  );
}
