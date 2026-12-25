# KannVa Café & Coffee House — static website

A fully static, self-contained bilingual (Deutsch / English) website for KannVa Café & Coffee House, Wexstraße 23, 10715 Berlin.

Built with Next.js 16 (App Router, static export) and React 19. The exported site in `out/` is plain HTML, CSS, JavaScript, fonts and images. There is **no backend, API, database, admin panel, login or online booking** and no form submits or stores data.

## Routes

| Public page | Deutsch | English |
|---|---|---|
| Home | `/de/` | `/en/` |
| Speisekarte / Menu | `/de/menu/` | `/en/menu/` |
| Über uns / About | `/de/about/` | `/en/about/` |
| Galerie / Gallery | `/de/gallery/` | `/en/gallery/` |
| Kontakt / Contact | `/de/contact/` | `/en/contact/` |
| Tisch reservieren / Book a table | `/de/reservation/` | `/en/reservation/` |
| Impressum / Legal notice | `/de/impressum/` | `/en/impressum/` |
| Datenschutz / Privacy | `/de/datenschutz/` | `/en/datenschutz/` |

Additional generated routes:

- `/`, `/menu/`, `/about/`, `/gallery/`, `/contact/`, `/reservation/`, `/impressum/`, `/datenschutz/` — legacy unprefixed URLs. Each is a small `noindex` page that redirects in the browser to the same page in the saved language (`localStorage["kannva-lang"]`), else the browser language (`en*` → English, everything else → German), keeping the hash. A `<noscript>` fallback offers both language links.
- `/404.html` — single static not-found document used for every unknown URL. It detects `/en/…` or `/de/…` from the path (otherwise saved/browser language), switches document language/title, and renders the normal header/footer.
- `/robots.txt` and `/sitemap.xml` — generated at build time from `NEXT_PUBLIC_SITE_URL` (default `https://kannva.de`). The sitemap lists all 16 localized pages with `hreflang` alternates.

URLs use trailing slashes. All images, fonts and CSS are local; no request is made to third parties unless a visitor clicks an external link (Instagram, Facebook, Google Maps).

## Commands

Requires Node.js 20.9 or newer (built and verified with Node 24.22.0).

```bash
npm install
npm run dev        # local development server (http://localhost:3000)
npm run typecheck  # TypeScript check, no emit
npm run build      # static export to out/ + Windows RSC filename fix
npm run preview    # serves out/ at http://127.0.0.1:4173 (PORT=… to change)
```

On Windows PowerShell, if `npm.ps1` is blocked by the execution policy, use `npm.cmd run build` (or `cmd /c npm run build`).

### Environment

Copy `.env.example` to `.env.production` (or export the variables in the build environment) before building for production:

```bash
NEXT_PUBLIC_SITE_URL=https://kannva.de
NEXT_PUBLIC_BASE_PATH=
```

`NEXT_PUBLIC_SITE_URL` is the full public base URL (no trailing slash) used for canonical links, `hreflang` alternates, Open Graph URLs/images, JSON-LD, `sitemap.xml` and `robots.txt`. `NEXT_PUBLIC_BASE_PATH` is optional and only needed when hosting under a sub-path, such as the GitHub Pages project site (`NEXT_PUBLIC_BASE_PATH=/kannva-cafe-prod` with `NEXT_PUBLIC_SITE_URL=https://hxxns-code.github.io/kannva-cafe-prod`). When set, `basePath` in `next.config.ts` prefixes Next.js routes and chunks, and internal assets, redirects, language switching and the 404 page are prefixed through `src/lib/base-path.ts`. `scripts/fix-export.mjs` also rewrites the self-hosted font `url()` paths in the exported CSS because Next.js does not apply `basePath` to CSS `url()` references. Both values are baked into the exported files. Leave `NEXT_PUBLIC_BASE_PATH` empty for a custom domain at the site root (e.g. `https://kannva.de`).

### Windows build note

Next.js 16.5.3 has a Windows-only static-export filename bug for RSC segment prefetch payloads: the export writes nested directories (`out/de/menu/__next.!KGRlKQ/de/menu/__PAGE__.txt`) while the client requests the flattened file (`__next.!KGRlKQ.de.menu.__PAGE__.txt`). `scripts/fix-export.mjs` flattens those files after `next build`; it is chained into `npm run build` and prints `fix-export: flattened 25 RSC segment payload file(s)` on Windows. On POSIX the export already writes flat files and the script does nothing for that step. The script also rewrites `/fonts/...` CSS `url()` references when `NEXT_PUBLIC_BASE_PATH` is set, printing `fix-export: prefixed font URLs in 1 stylesheet(s) with /kannva-cafe-prod`. Re-test both steps whenever Next.js is upgraded.

## Project structure

```text
src/
  app/
    (de)/de/…            German root layout and 8 pages
    (en)/en/…            English root layout and 8 pages
    (redirect)/…         Root and 7 legacy redirect pages
    global-not-found.tsx Standalone 404 document
    globals.css          Existing design system CSS, copied verbatim
    robots.ts, sitemap.ts
  components/
    SiteLayout, Header, Footer, Photo, EagerImage, NotFoundView, ScrollRestore, …
    pages/               Page components (Home, Menu, About, Gallery, Contact, Reservation, Legal)
  content/
    site.json, site.ts   Contact data, hours, about text/images, legal texts
    menu.json, menu.ts   Categories, dishes, prices, diet/allergen flags
  lib/
    i18n.ts              DE/EN UI dictionary (English is typed against German)
    hours.ts             Europe/Berlin open/closed status
    routes.ts, seo.ts, structured-data.ts, photos.ts, site-url.ts, base-path.ts, types.ts
public/
  photos/                Responsive WebP brand photos (built-in set)
  images/about/          The 5 current about_images + their -640/-1024 WebP variants
  fonts/                 Self-hosted DM Sans + Playfair Display WOFF2 + OFL licences
  favicon.svg, logo-forest.svg, logo-gold.svg
scripts/
  fix-export.mjs         Windows RSC export filename fix + base-path CSS font URLs
  serve.mjs              Zero-dependency preview server for out/
.github/
  workflows/deploy-pages.yml  Builds with the Pages base path and deploys out/ to GitHub Pages
```

Why the separate route groups: each language has its own `<html lang>` root layout, and the unprefixed paths are redirect helpers; route groups keep those layouts isolated without adding URL segments.

## Updating content (no CMS)

All editable content lives in two UTF-8 JSON files. After editing, run `npm run build` and deploy the new `out/`.

- `src/content/site.json` — name, phone, email, address, Maps/social URLs, `about` text (DE/EN), `aboutImages` (URL, optional `srcSet`, width, height, DE/EN alt), `openingHours` (`mon`…`sun`; `closed`, `open`, `close`), `exceptions` (`date`, `closed`, `open`, `close`, DE/EN `note`), `legal.impressum` and `legal.privacy` (DE/EN plain text with line breaks; rendered with `white-space: pre-wrap`).
- `src/content/menu.json` — `categories[]` with `id`, `slug`, DE/EN `name` and `note`, and `items[]` with `id`, DE/EN `name`/`description`, decimal-string `price` (e.g. `"8.50"`), `available`, `featured`, `diet` flags (`true` confirmed / `null` unconfirmed — only `true` is displayed) and `allergens` (array of keys such as `gluten`, `milk`, `celery`, or `null`).
- UI labels and page text that are not café content live in `src/lib/i18n.ts`. The English dictionary is typed against the German keys, so a missing translation fails the build.
- To add About/Gallery photos, copy the image into `public/images/about/` (or `public/…`), reference it as an absolute `/…` URL in `site.json`, and set its dimensions and both alt texts. For responsive delivery, also generate `<name>-640.webp` and `<name>-1024.webp` (same aspect ratio, 640 / 1024 px wide) and add a `srcSet` such as `"/images/about/<name>-640.webp 640w, /images/about/<name>-1024.webp 1024w, /images/about/<name>.webp 1600w"` (the last descriptor must be the image's real pixel width). `srcSet` is optional; without it the original URL is served alone. If you replace one of the 5 current photos, regenerate its two variants or remove its `srcSet` and delete the stale variant files.

Important: without a backend, changing hours, prices, menu items or legal texts requires editing these JSON files and rebuilding/redeploying. The old backend repository and database are not used by this site.

## What is implemented

- The existing visual design (`globals.css` is byte-identical to the original public stylesheet), photos, self-hosted fonts, page structure, navigation, mobile menu, language switch (preserving scroll position and hash), menu search/category chips, `#allergene` section, live open/closed status in Europe/Berlin time and accessible skip link.
- Responsive images throughout: built-in photos are served as WebP `srcset` (`640`/`1024`/`1600` px) and the 5 About/Gallery photos have pre-generated `-640.webp` and `-1024.webp` variants selected via `srcset`/`sizes`. Above-the-fold images load eagerly (the home hero with `fetchPriority="high"`); all others load lazily.
- Bilingual DE/EN routes, titles/descriptions, canonicals, `hreflang` (including `x-default` pointing to German), Open Graph metadata, JSON-LD `CafeOrCoffeeShop` on both home pages, sitemap, robots.txt and language-aware 404.
- **Static reservation page:** no online booking or form. It explains that reservations are handled personally by phone and provides `tel:` call links, contact details and opening hours. The header/footer reservation links remain available.
- No admin panel, admin assets, API routes, server actions, database or server runtime. Only browser storage used: `localStorage["kannva-lang"]` for the language choice and temporary `sessionStorage["kannva-scroll"]` for scroll restoration during a language switch. No cookies, analytics or trackers.

## Content provenance and owner confirmations

The site reproduces the current café content:

- Owner/operator: **Hafiz Muhammad Umair**, trading as KannVa Café & Coffee House, Wexstraße 23, 10715 Berlin. Named in the Impressum and privacy policy.
- Modified opening hours (Mon 09:00–18:00, Tue–Sun 06:00–21:00), no opening exceptions, no announcement and no promotions.
- 5 current `about_images` (shown on the About/Gallery pages) and 20 published menu items in 2 categories: Frühstück (8) and Pizza (12). Where the source descriptions are empty or pizza has no descriptions, they remain empty. Diet flags and allergens were `null`/unconfirmed in the source, so none are shown; the menu's allergen box directs guests to ask the café. `featured` flags are kept in the data though the static homepage does not render an API-driven featured list.
- **Photos:** the owner confirmed that all images are authentic photographs taken at the restaurant, including the food. Neutral descriptive DE/EN alt texts were authored for the 5 About/Gallery images because their DB alt texts were empty.
- **Legal texts:** updated for this static site — no `ENTWURF`/`DRAFT` notices, bracketed placeholders or references to the removed backend, admin area, database, S3 storage or online bookings. The Impressum names the owner and includes an image credit. The privacy policy covers only server log files, self-hosted fonts, the browser storage keys `kannva-lang` and `kannva-scroll`, and contact/reservations by phone or email (including Gmail as the email provider). The German version is legally binding; the English version is a convenience translation.

**Follow-ups to confirm with the owner (site is live on GitHub Pages):**

1. **Legal details.** No VAT identification number or commercial register entry was supplied, so those optional lines are omitted; add them if applicable. The live site is now hosted on GitHub Pages (GitHub, Inc.), while the privacy policy still refers generically to an external hosting provider and states log deletion within 7 days plus an Art. 28 GDPR processing agreement. Confirm GitHub Pages' actual server-log retention and data-processing terms match those statements (and name GitHub in the texts if required), or have the policy adjusted. Have the final texts reviewed by a legal adviser if desired; this is not legal advice.
2. **Content sign-off.** The owner should confirm current prices, opening hours, contact details, About text (which mentions bringing KannVa to Berlin) and that all 20 menu items and the pizza names are current, including halal/meat considerations. Menu/price updates require a rebuild and push to `main`.

## Deployment

### Live GitHub Pages site

The `main` branch is built and deployed to **https://hxxns-code.github.io/kannva-cafe-prod/** by `.github/workflows/deploy-pages.yml` (GitHub Actions Pages source). On every push to `main` or manual `workflow_dispatch`, the workflow:

1. installs with `npm ci` on Node 24,
2. runs `npm run typecheck` and `npm run build` with `NEXT_PUBLIC_BASE_PATH=/kannva-cafe-prod` and `NEXT_PUBLIC_SITE_URL=https://hxxns-code.github.io/kannva-cafe-prod`,
3. uploads `out/` with `actions/upload-pages-artifact` and deploys it with `actions/deploy-pages`.

The public repository is required for GitHub Pages on the GitHub Free plan. `public/.nojekyll` is part of the export. The workflow build bakes the `/kannva-cafe-prod` base path into links, assets, redirects, 404 page, sitemap and robots; links below refer to paths inside that base (e.g. `https://hxxns-code.github.io/kannva-cafe-prod/de/`). A local `npm run build` without those variables still produces a root-hosted build for local preview or a custom domain.

### Other static hosts / custom domain

`npm run build` writes the complete site to `out/` (about 5.8 MB / 5.82 MB, 175 files including `.nojekyll`; the build reports 28 static routes/endpoints). Deploy the **contents of `out/`** to any HTTPS static host (Netlify, Cloudflare Pages, GitHub Pages, Vercel static, nginx/Apache, S3 + CDN). No Node server or database is required at runtime. For a root custom domain such as `https://kannva.de`, build with `NEXT_PUBLIC_SITE_URL=https://kannva.de` and leave `NEXT_PUBLIC_BASE_PATH` empty.

Hosting requirements:

- Configure the host to serve `404.html` for unknown URLs with HTTP status **404** (Netlify, Cloudflare Pages and GitHub Pages do this automatically; on nginx use `error_page 404 /404.html;`).
- Do **not** add an SPA catch-all rewrite to `index.html`; unknown paths must return `404.html`. Plain directory index resolution for `/de/` → `de/index.html`, `/en/menu/` → `en/menu/index.html` is required (the default on static hosts). Redirect extensionless paths to the trailing-slash URL (e.g. `/de` → `/de/`).
- Serve all files in `out/`, including the `__next.*.txt` RSC prefetch payloads in every route directory. Plain-text MIME type (`text/plain` or `text/x-component`) is fine; they must not be blocked or rewritten. Unknown `?_rsc=…` query strings on static files are ignored by static hosts.
- Recommended caching: hashed assets under `/_next/static/` → `Cache-Control: public, max-age=31536000, immutable`; HTML → `no-cache` or short cache; `/photos/`, `/images/`, `/fonts/` → long-lived cache. Enable HTTPS and gzip/brotli compression (CSS/JS/HTML are static text).
- The client-side redirects for `/` and legacy paths are ordinary static HTML pages with `noindex, follow` and a `<noscript>` fallback. They rely on JavaScript; that is expected for this static export.
- For SEO, build with `NEXT_PUBLIC_SITE_URL=https://kannva.de` and verify the deployed canonical/sitemap URLs point at the real domain. `robots.txt` allows all and points to `/sitemap.xml`.

### Post-deploy smoke check

1. `/de/` and `/en/` load with correct language, fonts, photos and live open/closed status.
2. Header/footer links, language switch (including scroll position), mobile menu and menu search/category links work.
3. `/` redirects to `/de/` or `/en/` according to the saved/browser language; `/menu` redirects to `/de/menu/` or `/en/menu/`.
4. An unknown path such as `/en/missing/` returns HTTP 404 with the English 404 page and `noindex`.
5. `/robots.txt` and `/sitemap.xml` are reachable and use the production domain.
6. Check the browser network/console for any missing asset or prefetch `.txt` 404s.

## Verified in this build

- `npm run typecheck` passes.
- `npm run build` passes: 28 static pages/endpoints generated, 25 RSC payloads flattened by the Windows workaround.
- Output audit: all 16 localized pages return 200 with the correct `<html lang>`, canonical, 3 `hreflang` links, title and description; all 7 legacy redirect routes plus `/` return `noindex` redirect documents with `<noscript>` links; all referenced internal assets and links resolve; unknown paths return 404 with a single `noindex` robots meta, favicon and language-aware content; `sitemap.xml` has 16 URLs / 48 alternates; `robots.txt` references the sitemap.
- Legal pages check: `/de/impressum/`, `/en/impressum/`, `/de/datenschutz/` and `/en/datenschutz/` name the owner, contain no `ENTWURF`/`DRAFT` notices, bracketed placeholders or references to the removed backend/booking/admin features, and render with the expected titles, no console warnings and no horizontal overflow.
- Browser checks (Chromium via OpenCode preview at `http://127.0.0.1:4173`): zero console errors or warnings on all normal pages, all RSC prefetch requests 200, client-side navigation and language switch work (scroll preserved), menu search/filter/empty state/category chips/`#allergene` work, mobile menu opens/closes, open-status renders, English/German 404 title and content update correctly. Viewport sweeps from 320 to 1440 px show no horizontal overflow and select the expected `-640` / `-1024` / `1600` image variant at each width and DPR.
- Prefetch and payload audit: the About/Gallery lead images and the home hero no longer appear as image preload hints in any `.txt` RSC payload, so prefetching those routes from another page downloads no unused photos and logs no preload warning while link prefetch stays enabled everywhere. The legal texts are not present in any client JavaScript chunk, `404.html`, or the 404 page data (the 404 view receives only trimmed `SHELL` data).
- GitHub Pages base-path build (`NEXT_PUBLIC_BASE_PATH=/kannva-cafe-prod`, `NEXT_PUBLIC_SITE_URL=https://hxxns-code.github.io/kannva-cafe-prod`): exported HTML links/assets, metadata, JSON-LD, sitemap and robots use the `/kannva-cafe-prod` prefix, `scripts/fix-export.mjs` rewrites the CSS font URLs, and no internal reference is missing. Tested both in a local sub-path server simulation and live.
- Live deployment verified (workflow run `51813155158`, 2026-12-25) at **https://hxxns-code.github.io/kannva-cafe-prod/**: `/de/`, `/en/`, `/de/menu/`, `/en/about/`, `/de/gallery/`, `/en/datenschutz/` and `/impressum/` return 200 with prefixed assets; fonts, photos and `/images/about/` images load; RSC prefetch `.txt` requests stay under `/kannva-cafe-prod/` and return 200; `/` redirects to the preferred language; `/menu/#allergene` redirects preserving the hash; menu search empty state and the language-switch scroll restore (650 px) work; unknown paths return HTTP 404 with the custom language-aware 404 page and `noindex`; normal pages log zero console warnings/errors. Local preview remains the root-hosted build (`http://127.0.0.1:4173`).
- The original project at `C:\Users\User\Downloads\kannva-cafe (4)` was not modified by this static conversion (it already had uncommitted user changes; those were left untouched).

## Notes for maintainers

- This project is a standalone static export; it does not include the old FastAPI backend, admin UI, booking tables/routes (`/reservation/:reference`), admin route or API client code. Old dynamic URLs such as `/de/reservation/<reference>` now land on the 404 page.
- The image tags on About/Gallery (`EagerImage`) and in the shared `Photo` component are deliberately client components. React adds a preload hint to a route's RSC prefetch payload only for non-lazy images rendered in server components, and Next.js replays that hint on every page that prefetches the route — which downloads the image where it is not shown and triggers Chrome's unused-preload warning. Inside a client boundary the image still gets its own preload in the page HTML, but no cross-route hint. Keep `eager` / `fetchPriority="high"` on the home hero only; the only image preload hint left in `.txt` payloads is the logo.
- The 404 view receives only the trimmed `SHELL` object (phone, email, address, social URLs, opening hours, exceptions) rather than the full `SITE`. Do not pass full `SITE` to `NotFoundView`, or the legal texts will be serialized into `404.html` and the client bundle again.
- `globalNotFound` in `next.config.ts` is still an experimental Next.js feature; `trailingSlash: true` and `output: "export"` are required for the current route/redirect setup. Do not remove the route groups without rechecking root-layout conflicts.
- The preview server (`scripts/serve.mjs`) is a zero-dependency local tool for checking a root-hosted `out/`; it is not needed in production. A build made with `NEXT_PUBLIC_BASE_PATH` must be served from that sub-path (GitHub Pages does this automatically at `/kannva-cafe-prod/`).
- This folder is the public Git repository tracking `main`, with remote `origin` at `https://github.com/hxxns-code/kannva-cafe-prod` (public so GitHub Pages is available on the Free plan; the repo contains no secrets or env files). Build output (`out/`, `.next/`), `node_modules` and local env files are gitignored. Pushing to `main` triggers the Pages workflow. Commit and push changes after content edits or dependency upgrades.
