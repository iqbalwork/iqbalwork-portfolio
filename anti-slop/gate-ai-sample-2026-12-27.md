# Delivery gate: AI page (ai/) and KMP talks list, 2026-12-27

Mode: during. Design read: landing page for event organisers and teams who want someone to teach or talk about AI, overhead-projector sheets on a plum hall, ENERGY 3 / RHYTHM 3 / MOTION 2. The owner picked the direction from sketches and approved the built page on 2026-12-27.

Replaces the earlier report on the board-and-paper style.

## Result

AI page: full gate, all items pass, with the limits written beside them. Nothing is committed or published.

## Block 1: Hard gate

- R-02 PASS: no em dash in the built pages or the sources.
- R-03 PASS: 320, 375 and 390px have horizontal overflow 0; no link or step control under 44px; step labels go to two columns at 360px and below.
- R-17 PASS: no statistics on the AI page.
- R-18 PASS: no testimonials.
- R-23 PASS: portrait and video covers are the owner's existing files. The favicon is new and listed in `ai/DESIGN.md` as a proposal to confirm.
- R-24 PASS: every nav link has a matching section.
- R-25 PASS: token pairs computed, lowest 5.6:1 (soft text on pink); overlap colours 8:1 or better. Computed from the colour values, not sampled from rendered pixels.
- R-26 PASS: the four step controls change the sheets and the answer; everything else is a real link.
- R-27 PASS: static page, nothing is fetched or filtered. Without script every sheet is already laid.
- R-28 PASS: no FAQ.
- R-32 PASS: tabbed through the whole page at 320px; arrow keys move between steps; the checked step shows its focus outline; the phone header tabs in the order it reads.
- R-33 PASS: written in source.
- R-34 PASS: one theme.
- R-35 PASS with limits: `build:ai` 0 errors and 0 warnings, no console errors. Steps 1 to 4 show 0 to 3 context sheets with the matching answer. Instagram, TikTok, Threads, WhatsApp, iqbalwork.com and project links answer 200. The three Gamma links answer 403 to a script (bot check), so they were not verified. The `ai.iqbalwork.com` canonical links do not resolve yet. Mail link checked by its href only.
- R-36 PASS: no compliance or performance claims beyond the harness sentence already on the site.
- R-37 PASS: direction recorded in `ai/.impeccable/surfaces/landing-astro.md` and `ai/DESIGN.md`; the page carries `noindex`.
- R-38 PASS with one open point: three class slots are marked "Waiting for material"; the caption demo says it is a written example. The three deck titles were taken from their links because Gamma shows a bot check. The owner cleared the Gamma decks for public use.
- R-39 PASS: lang, title, landmarks, one h1, alt on images, radios have labels, reduced motion turns transitions and animation off (checked in source, not emulated). The sheet sequence ends in about 3s.
- R-40 PASS: images have width and height and are lazy below the fold; the only script is small and inline. Speed not measured.

## Block 2: Purpose gate

- R-01 PASS: the one gradient is the lamp beam, part of the projector motif.
- R-04 PASS: no icons.
- R-06 PASS: one family, Bricolage Grotesque, shared with iqbalwork.com; condensed heavy cuts read like marker on a slide.
- R-07, R-09, R-10, R-22 PASS: no grid background, badges, glass or illustrations.
- R-08 PASS: no arrows.
- R-12 PASS: one shadow, under the screen, to lift it off the wall.
- R-13 PASS: light only at the screen and lens.
- R-14 PASS: video mounts share a size because the four posts are the same kind of thing.
- R-19 PASS: sheets being laid is the demonstration itself; the harness sheets gather once on scroll; hovers are small.

## Block 3: Liveliness

Dials set and followed. Focal point: the headline and the screen. Whitespace separates the sections. Accent: amber, only for inviting. Motif: overlapping transparent sheets (hero, harness). Design read declared above.

## Block 4: Craft

All "no". Sections follow the owner's material: teaching, talks, harness, contact. CTAs name the action. No buzzwords added.

## Scoped: KMP page talks list

- R-02 PASS: no em dash.
- R-03, R-39 PASS: 375px overflow 0, deck links 44px, each link has its own accessible name.
- R-26, R-35 PASS with limits: `build:kmp` 0 errors, three deck links present in EN and ID, no console errors. Gamma blocks scripts, so the three decks were not opened.
- R-38 PASS with one open point: deck titles come from their links and from `src/data`.
- Untouched blocks (outside this edit): N/A.

## Other reviews

- Impeccable finish review: first pass "fix" with 7 items; second pass resolved 4, marked 3 partial and found 2 regressions. Those 5 were then fixed and checked in the browser by the builder; the reviewer did not see them.
- transitions-polish: motion uses the token scale (500ms in, 350ms out, 150ms swaps); no further changes proposed.
- better-interface: Not reviewed. Its seven domain skills (accessibility, layout, writing, typography, colors, ui, motion) are not installed, so no holistic verdict is claimed.
