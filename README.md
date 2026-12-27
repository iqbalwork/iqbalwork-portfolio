# iqbalwork-portfolio

Portfolio site for Iqbal Fauzi, Senior Android Engineer (Kotlin Multiplatform). Static Astro site, deployed to Cloudflare Workers as static files.

Stack: Astro 7, Tailwind CSS v4 (`@tailwindcss/vite`), `@astrojs/sitemap`, Fontsource (Bricolage Grotesque, Inter, JetBrains Mono). No client framework; three small scripts (mobile menu, scroll reveal, language picker).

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

## KMP page (kmp.iqbalwork.com)

A second static site in this repo, in `kmp/`, with its own look (`kmp/DESIGN.md`). It reads shared facts from `src/data`.

```bash
npm run dev:kmp       # http://localhost:4330
npm run build:kmp     # astro check + static build to dist-kmp/
```

The hero and the five steps under it are told by one 3D scene (`kmp/scene/`, Three.js, loaded after the text). Where it cannot run, each step shows a still. The stills and `og.png` / `og-id.png` are rendered from the scene; after changing it, its labels or the hero headline, run this with the dev server up, then rebuild:

```bash
PUPPETEER=/path/to/node_modules/puppeteer-core node scripts/make-kmp-stills.mjs
```

It needs `puppeteer-core` (not a dependency of this repo) and a Chromium-based browser; see the top of the script.

To deploy, add a second Worker in Cloudflare from the same GitHub repo:

- Name `iqbalwork-kmp`, build command `npm run build:kmp`, deploy command `npx wrangler deploy -c wrangler.kmp.jsonc`
- After the first deploy, add `kmp.iqbalwork.com` under the Worker's Settings, Domains & Routes

## AI page (ai.iqbalwork.com), sample

A third static site in `ai/`, with its own look (`ai/DESIGN.md`). Not published yet: the dashed slots wait for real material, listed under "Before publishing" there.

```bash
npm run dev:ai        # http://localhost:4340
npm run build:ai      # astro check + static build to dist-ai/
```

To deploy later: a third Worker named `iqbalwork-ai`, build command `npm run build:ai`, deploy command `npx wrangler deploy -c wrangler.ai.jsonc`, then add `ai.iqbalwork.com` as its domain.

## Where things live

- `src/data/en.ts` and `src/data/id.ts`: all copy, one file per language. English is the default page at `/`, Indonesian is at `/id/`. English pages show a language picker until the visitor chooses. Work projects have their own page at `/work/<slug>/` and `/id/proyek/<slug>/`, built from `work` in the same files.
- `src/data/shared.ts`: values that are the same in both languages (WhatsApp, email, links, types)
- `public/og.png` (Indonesian headline) and `public/og-en.png`: share images, regenerate both if a headline or the domain changes (see Deploy)
- `src/layouts/Base.astro`: SEO head, OG/Twitter tags, JSON-LD (Person, ProfilePage), reveal observer
- `src/components/`: Header, Hero (intro), Work (card grid), CoverArt (card pictures), SharedCode (Kotlin Multiplatform), AiWork and HarnessFlow (AI harness), Experience (timeline, stack, testimonials), Speaking, Social (videos and accounts of @uziro.id), Contact (the only section that offers work), Project (one work project's page), Footer
- `src/styles/global.css`: `@theme` tokens and `@utility` classes
- `PRODUCT.md`: product facts, approved metrics and what must not be invented

## TODO before launch

Find them all with `grep -rn TODO src/ README.md`.

- [ ] Bobobox: update "the new iOS app is in progress" (intro, Shared code, project page, both languages) when that app is released
- [ ] Robithoh on iOS: add the platform once it is in the App Store
- [x] CV link: removed for now (`site.links.cv`, shown again when set)
- [x] Profile photo and screenshots in `public/img/` (WebP, all under 70 KB, metadata stripped)
- [x] Compose Multiplatform demos in `public/lab/compose/` (built from branch `lab-demos` of the old repo, `?demo=pod` or `?demo=verse`)
- [ ] Testimonials: only real ones, with permission. The section stays hidden while the list is empty.

## Gotchas

- Tailwind v4: classes that other classes `@apply` must be declared with `@utility`. Don't `@reference` global.css inside scoped `<style>`; use plain CSS or `is:global`.
- Astro parses `{ }` in markup. Keep such text in `en.ts` strings, or escape as `&#123;` / `&#125;`.
- `data-reveal` is progressive enhancement: content is hidden only after JS adds `.js` to `<html>`, and a timer reveals everything after 2.5 s if the observer never runs.
