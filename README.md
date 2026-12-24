# Shasho Mariam Church website

A static, bilingual (English / Amharic), accessible informational website for **Shasho Mariam Ethiopian Orthodox Tewahedo Church** in Shasho, Kebele 36, Simada Woreda, South Gondar Zone, Amhara Region, Ethiopia.

Built with Nuxt 4, Vue 3, TypeScript and Tailwind CSS. All content lives in local JSON files under `app/data/`, and the site is deployed as plain static files.

## Important: confirmed and general content

The church location is:

**Shasho Mariam, Kebele 36, Simada Woreda, South Gondar Zone, Amhara Region, Ethiopia**

The map pin uses coordinates `11.2244948, 38.3597003` from the public Google Maps listing (`ሻሾ ቅድስት ማርያም ቤተክርስቲያን | Shasho St. Maryam Church`). Local road names and entrance details are not yet published and are marked as to be confirmed locally.

Parish-specific phone, email, social links, exact service times, local history, local feast programmes and approved recordings are not publicly available and have **not** been invented. The site uses general Ethiopian Orthodox Tewahedo Church practice (for example, Sunday and major-feast Divine Liturgy) and clearly tells visitors to confirm local times and contacts before travelling. Add the real details when the parish supplies them.

The wider Ethiopian Orthodox Tewahedo Church background copy (history context, feasts, teachings and worship customs) is general heritage material. It is not an official statement from the parish or the Church, and the Amharic copy has not been reviewed by a native Amharic or Church reviewer. Both should be reviewed before launch.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, welcome, pillars, explore cards, feasts preview, quick info |
| `/about` | About: wider heritage, parish context, mission, St Mary |
| `/services` | Services: worship, liturgy, sacraments, what to expect |
| `/events` | Feasts and celebrations: Timkat, Meskel, Genna, Fasika, Marian feasts |
| `/teachings` | Teachings listing |
| `/teachings/[slug]` | Teaching article (generated from `teachings.json`) |
| `/gallery` | Gallery with category filters and keyboard-accessible lightbox |
| `/visit` | Visit Us: address, map, directions, etiquette |
| `/contact` | Contact channels and FAQ |
| `/credits` | Photo credits, licences and typefaces (excluded from sitemap) |

Generated extras: `/robots.txt`, `/sitemap.xml`, `404.html`, `200.html`.

## Features

- Responsive layout with mobile full-screen navigation, focus trap, Escape close and focus restore.
- English / Amharic switching stored in `localStorage` (`shasho-locale`) and reflected in `<html lang>`.
- Per-page SEO title, description, canonical link, Open Graph/Twitter tags and `Church` JSON-LD.
- Self-hosted fonts (Cormorant Garamond, Inter, Noto Sans Ethiopic, Noto Serif Ethiopic).
- WebP images with responsive `srcset`, lazy loading and a 1440px upgrade helper for heroes.
- Smooth scrolling with scroll padding for the sticky header.
- Scroll-reveal animations with a reduced-motion and no-JavaScript fallback.
- Accessible gallery lightbox: Escape/arrow keys, focus trap, focus restore and body scroll lock.
- Static output: no runtime server required.

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Other commands:

```bash
npm run lint       # ESLint
npm run lint:fix   # ESLint autofix
npm run typecheck  # Vue / TypeScript typecheck
npm run generate   # static build into .output/public
```

To inspect the statically generated site locally, serve `.output/public` with any static file server (for example `npx serve .output/public` or `python3 -m http.server --directory .output/public`). `npm run preview` is available for the server build produced by `npm run build`.

## Editing content

All copy is in `app/data/`. Bilingual fields use the shape:

```json
{ "en": "English text", "am": "የአማርኛ ጽሑፍ" }
```

Files:

- `church.json` — parish name, address, coordinates, map embed/links and the map-pin note.
- `navigation.json` — header and mobile navigation labels and routes.
- `ui.json` — shared strings: buttons, quick info labels, footer, gallery viewer labels, 404 text and the closing call-to-action band.
- `home.json`, `about.json`, `services.json`, `events.json`, `teachings.json`, `gallery.json`, `visit.json`, `contact.json` — page content and per-page SEO text.

Types for every field are in `app/types/content.ts`. Run `npm run typecheck` after editing to catch missing or mistyped fields.

### Adding a teaching

Add an object to `articles` in `app/data/teachings.json` with `slug`, `category`, `readingTime`, `title`, `excerpt`, `pullQuote` and `sections` (each section has `heading` and `body` paragraphs). A page is generated automatically at `/teachings/<slug>` and included in the sitemap when linked from the listing.

### Adding a gallery photograph

1. Resize the image to two WebP versions: `public/images/gallery/<slug>-720.webp` and `public/images/gallery/<slug>-1440.webp`.
2. Add an entry to `items` in `app/data/gallery.json` with `slug`, `category`, `title`, `caption`, `alt`, `width`, `height` and a `credit` object (`author`, `license`, `licenseUrl`, `sourceUrl`).

The photo automatically appears in the gallery, lightbox and credits page. Use a `category` that already exists in `gallery.json`, or add one to `categories`.

Hero and other large images live in `public/images/`. Referencing a path ending in `-720.webp` in a `PageHero` will automatically use the `-1440.webp` version where available (see `app/utils/media.ts`).

### Replacing general or unconfirmed parish details

- Service times: `services.json` (`items[].schedule`, `scheduleNote`), `home.json` (`visit.timesValue`, `visit.note`), `events.json` (`dateNote`) and `visit.json` cards.
- Phone, email and social links: `contact.json` `channels` and `visit.json` cards. Update the text and set `status` to `location` and `actionLabel` / `actionHref` when a live link exists.
- Map pin, local directions and travel advice: update `church.json` coordinates/links and the travel wording in `visit.json` once the parish confirms them.
- Recordings: no approved audio was supplied, so no audio player is included yet. Add an audio field to `TeachingArticle` in `app/types/content.ts` and render it in `app/pages/teachings/[slug].vue` once recordings are approved.

After any content change, re-run `npm run generate`.

## Deployment

Static hosting (Netlify, Cloudflare Pages, GitHub Pages, S3, nginx, etc.) can serve the `.output/public` directory.

1. Set the real public URL before building so canonical links, Open Graph URLs, `sitemap.xml` and `robots.txt` are correct:

   ```bash
   NUXT_PUBLIC_SITE_URL=https://your-real-domain.org npm run generate
   ```

   Copy `.env.example` to `.env` for local builds. The fallback URL is `https://shashomariam.example`, which is a placeholder and should not be shipped.

2. Configure the host to serve `404.html` for unknown paths (most static hosts detect `404.html` automatically).
3. Client-side navigation uses pre-rendered `index.html` files; `200.html` is available for hosts that use it as a SPA fallback, but the site is fully pre-rendered and works without SPA fallback.

## Images and fonts

Photographs are representative images of wider Ethiopian Orthodox Tewahedo heritage from Wikimedia Commons, not photographs of Shasho Mariam Church itself unless noted. Credits, authors, licences and source links are listed on `/credits` and are stored in `gallery.json` and the extra hero/portrait credits in `app/pages/credits.vue`. Check each licence before reusing images elsewhere.

Fonts are self-hosted from Google Fonts under the SIL Open Font License 1.1.

## Site credit

Website powered by **Andarg Worku** — phone `0918883711` (`tel:+251918883711`), email `andargworku8240@gmail.com`. The credit is shown in the footer and configured under `footer` in `app/data/ui.json`.

## Project structure

```text
app/
  assets/css/main.css       Tailwind v4 theme, fonts, component utilities
  components/               Header, footer, cards, hero, lightbox, icons
  composables/              useLocale, usePageSeo
  data/                     Editable JSON content and typed exports
  pages/                    Routes
  plugins/                  Client locale persistence, reveal observer
  types/content.ts          Content interfaces
  utils/media.ts            Image path helpers
  app.vue                   App shell, skip link, header/footer
  error.vue                 Custom error / 404 page
public/
  fonts/                    Self-hosted WOFF2 fonts
  images/                   Hero, portraits, OG image, gallery WebPs
  favicon.svg, apple-touch-icon.png
server/routes/robots.txt.ts Dynamic robots.txt using the configured site URL
nuxt.config.ts              Modules, SEO defaults, sitemap, prerender config
```

## Pre-launch checklist

- [ ] Confirm the map pin, local directions, service times, phone, email and social links with the parish.
- [ ] Review all general Church copy and remove or adjust anything the parish does not want stated as background.
- [ ] Have the Amharic copy reviewed by a native speaker and a Church reviewer.
- [ ] Replace the placeholder `NUXT_PUBLIC_SITE_URL` with the real domain.
- [ ] Add photos of Shasho Mariam Church itself when approved.
- [ ] Review image licences and attribution before publishing.
- [ ] Run `npm run lint`, `npm run typecheck` and `npm run generate`.
