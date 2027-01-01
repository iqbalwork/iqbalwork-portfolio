# kmp.iqbalwork.com: Android / Material Lightweight Redesign

Date: 2026-12-28
Scope: `kmp/` (`kmp.iqbalwork.com`), built via `npm run build:kmp` to `dist-kmp/` and deployed via `wrangler.kmp.jsonc`.
Mode: `antislop` DURING.

## Context & Goal

The previous `kmp/` site used a full-viewport Three.js WebGL scene (`kmp/scene/`) with `MeshPhysicalMaterial` (`transmission: 1`, `dispersion: 0.2`), `PMREMGenerator` + `RoomEnvironment`, 2048x2048 `PCFShadowMap`, high-resolution `CanvasTexture`s, and continuous scroll-linked camera/geometry updates. It tested smoothly only on Apple M2 desktop headless Brave and is heavy on real mid-range phones, integrated GPUs, Safari, and Firefox.

Goal: replace the 3D scene with a lightweight, scannable, Android / Material tonal landing page inspired by the clarity and interactive polish of `farhanfym.my.id/en`, without cloning macOS/Bliss/iMessage or inheriting its heavy DOM/Lenis/blur footprint.

## Design Read & Dials

Reading this as: a technical Kotlin Multiplatform landing page for CTOs and engineering leads, in a clean Android / Material You tonal language, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Architecture

- Static Astro 7 page (zero client-side framework runtime, zero WebGL, zero Lenis, zero scroll-hijacking).
- Modular components inside `kmp/components/`:
  1. `Header.astro`: sticky solid tonal bar (no `backdrop-filter`), brand link, nav links (`#how`, `#projects`, `#check`, `#contact`), Light/Dark toggle (persisted in `localStorage` with pre-paint init script), EN/ID language switcher, primary contact CTA, mobile `popover` menu.
  2. `KmpSimulator.astro`: HTML/CSS 2-phone interactive diagram (Pixel-inspired Android frame + iPhone frame) with 4 selectable architecture steps (`Duplicated` -> `Move 1 layer` -> `Shared core` -> `Native parts`) and synced `Logic only` / `Logic and screens` radio switch. Driven by CSS `:has()` + `data-step` attribute with clean `transform`/`opacity` Material transitions. Works without JS (defaults readable, radios switch UI/code cleanly).
  3. `CodePanel.astro`: `Shared` / `Android` / `iOS` tabbed code viewer powered by Astro's built-in Shiki `<Code>` component and `kmp/code.ts`, synced directly to the `Logic only` / `Logic and screens` radio buttons via CSS `:has()`.
  4. `FilesExplorer.astro`: Material Files-inspired project & talk directory containing all 9 real KMP items (`Bobobox`, `Talangraga Umroh`, `Robithoh`, 3 Gamma decks, 3 additional online KMP talks). Four working filter tabs (`All`, `Production`, `Own Apps`, `Talks & Decks`), empty-state fallback, and a native `<dialog>` detail sheet (Escape-closable, backdrop-closable, focus return) displaying full Bobobox status, real screenshots, shared-code bars, and external links.
  5. `RcsContact.astro`: Google Messages / RCS-inspired closing section with Iqbal's real photo, incoming message bubbles stating what to send and the 24-hour reply SLA, and real action buttons (`WhatsApp`, `Email`, `Copy email` with live clipboard state feedback). No fake message input form.
- `kmp/Landing.astro`: page shell, SEO/OG/hreflang metadata, inline pre-paint theme/motion script, Hero with large `Inter Variable` headline, real avatar (`iqbal-fauzi-2026.webp`, `fetchpriority="high"`), inline Android/iOS/Kotlin marks, primary CTA, and synced quick switch.
- `kmp/styles.css`: semantic CSS custom properties for both Light (default `#f8f9fc`) and Dark (`#0f1117`) themes, KMP purple accent, Material tonal elevation, responsive breakpoints in `em`, forced-colors safety, and `prefers-reduced-motion: reduce`.
- `kmp/motion.ts`: slim progressive-enhancement module (~100 lines) handling theme toggle, step tab updates, `Logic only`/`Logic and screens` sync, Files category filtering, `<dialog>` detail sheet opening/closing, clipboard copy feedback, and mobile popover auto-close.

## Removals & Preservations

- Removed: `kmp/scene/`, `kmp/public/img/scene/`, `scripts/make-kmp-stills.mjs`, and `three` + `@types/three` from `package.json`.
- Preserved: `kmp/code.ts`, `kmp/public/img/app-bobobox-home.webp`, `kmp/public/img/app-robithoh-home.webp`, `kmp/public/img/iqbal-fauzi-2026.webp`, `kmp/public/og.png`, `kmp/public/og-id.png` (existing share images kept temporarily until regenerated separately), `astro.kmp.config.mjs`, `wrangler.kmp.jsonc`, `src/`, and `ai/`.

## Constraints & Verification

- Exact bilingual parity between EN (`/`) and ID (`/id/`), sourced strictly from `src/data/` and `kmp/content.ts`.
- Zero em dashes, zero fabricated stats/testimonials/claims.
- WCAG AA contrast verified mathematically and visually in both Light and Dark modes.
- Verified with `npm run build:kmp` (`astro check` + static build), DOM/asset inspection, and interactive click-through of every control at desktop and mobile (`360x740` / `390x844`).
