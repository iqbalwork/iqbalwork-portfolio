# iqbalwork-portfolio

Portfolio site for Iqbal Fauzi, Product Engineer for digital & AI products. Static Astro site, deployed to Cloudflare Workers as static files.

Stack: Astro 7, Tailwind CSS v4 (`@tailwindcss/vite`), `@astrojs/sitemap`, Fontsource (Bricolage Grotesque, Inter, JetBrains Mono). No client framework; three small scripts (mobile menu, scroll reveal, readiness check).

## Commands

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + static build to dist/
npm run preview
```

## Deploy (Cloudflare Workers)

Workers Builds builds from this GitHub repo on every push to `main`.

- Build command `npm run build`, deploy command `npx wrangler deploy`. `wrangler.jsonc` tells it to serve `dist/` as static files
- Node version comes from `.node-version` (22)
- Build variable `SITE_URL` (Settings, Build, Build variables), e.g. `https://example.com`: canonical links, sitemap, `robots.txt`, OG tags and JSON-LD all use it. Without it they point to `http://localhost:4321`
- Missing pages: `404.html` (EN) and `id/404.html` (ID), from `src/components/NotFound.astro`. `not_found_handling` in `wrangler.jsonc` serves them; the Indonesian file is moved into place in `astro.config.mjs`
- `public/_redirects`: sends the old addresses (`/en/`, `/en/work/`, `/proyek/`) to the current ones. Cloudflare only; `npm run preview` ignores it
- `public/_headers`: long cache for hashed assets in `/_astro/`
- After the domain changes, regenerate the share images: `SITE_URL=https://example.com python3 scripts/make-og.py`

## Where things live

- `src/data/en.ts` and `src/data/id.ts`: all copy, one file per language. English is the default page at `/`, Indonesian is at `/id/`. English pages show a language picker until the visitor chooses. Work projects have their own page at `/work/<slug>/` and `/id/proyek/<slug>/`, built from `work` in the same files. Readiness-check weights live only in `en.ts`; `id.ts` copies them and only translates the text
- `src/data/shared.ts`: values that are the same in both languages (WhatsApp, email, links, booking URL, types)
- `public/og.png` (Indonesian headline) and `public/og-en.png`: share images, regenerate both if a headline or the domain changes (see Deploy)
- `src/lib/readiness.ts`: scoring, `recommend()` and the prefilled message
- `src/layouts/Base.astro`: SEO head, OG/Twitter tags, JSON-LD (Person, ProfessionalService, FAQPage), reveal observer
- `src/components/`: Header, Hero, Services (problems + services), Assessment, Work (card grid), CoverArt (card pictures), Project (one work project's page), More (process, about, testimonials, FAQ, contact), Footer
- `src/styles/global.css`: `@theme` tokens and `@utility` classes
- `PRODUCT.md`: product facts, approved metrics and what must not be invented

## TODO before launch

Find them all with `grep -rn TODO src/ README.md`.

- [x] Availability text: "Taking one new project from January 2027"
- [ ] Booking URL (`site.bookingUrl`), the Book a call button stays hidden while empty
- [x] CV link: removed for now (`site.links.cv`, shown again when set)
- [x] FAQ: NDA answer added; the Bobobox question is left out by choice
- [x] Process steps confirmed
- [x] Profile photo and screenshots in `public/img/` (WebP, all under 70 KB, metadata stripped)
- [x] Compose Multiplatform demos in `public/lab/compose/` (built from branch `lab-demos` of the old repo, `?demo=pod` or `?demo=verse`)
- [ ] Testimonials: only real ones, with permission. The section stays hidden while the list is empty.

## Gotchas

- Tailwind v4: classes that other classes `@apply` must be declared with `@utility`. Don't `@reference` global.css inside scoped `<style>`; use plain CSS or `is:global`.
- Astro parses `{ }` in markup. Keep code samples in `en.ts` strings, or escape as `&#123;` / `&#125;`.
- Hero grid children need `min-w-0` or the code card overflows on mobile.
- `data-reveal` is progressive enhancement: content is hidden only after JS adds `.js` to `<html>`, and a timer reveals everything after 2.5 s if the observer never runs.
