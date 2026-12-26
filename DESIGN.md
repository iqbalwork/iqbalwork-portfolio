# Design

Direction: editorial and warm, chosen by the owner. Reworked on 2026-12-25 from a services page into a personal profile (reference: faizintifada.com for structure, not for looks).

Dials: ENERGY 1 / RHYTHM 2 / MOTION 2 (lowered with the owner's OK on 2026-12-25).

## Palette (tokens in `src/styles/global.css`)

| Token | Hex | Role |
|---|---|---|
| paper | #f2efe6 | page ground |
| paper-deep | #e8e3d4 | the AI section at 50%; also the ground of one work card |
| ink | #14201a | text |
| ink-soft | #46524b | secondary text, 7:1 on paper |
| forest | #1d4a33 | the one core colour: links, fact chips, contact band |
| forest-deep | #143726 | hover, footer |
| lime | #c8f04f | single accent: highlighter stroke, shared-code bars, marks inside drawings, the one button. Never text on paper. |
| night | #0f1813 | the Kotlin Multiplatform band |
| mist | #b9c6bd | secondary text on night |

## Type

- Bricolage Grotesque (variable, wdth axis) for headings, condensed with `font-stretch` 78 to 85%. This is the typographic half of the identity.
- Inter for text and UI.
- JetBrains Mono only for code and file paths.

## Identity motif

The lime highlighter stroke (`mark-lime`), used once: "share the same logic" in the intro. The same lime then marks shared code in the Kotlin Multiplatform band.

## Page order

Intro, Work, Shared code (Kotlin Multiplatform), AI, Experience, Speaking, Social media, Work with me. The last one is the only section that offers work: no contact button in the header and no call to action on project pages.

## Composition

- Two-column sections, heading left and content right, separated by hairline rules or a change of ground. Speaking breaks this on purpose: photos run the full width.
- Lists use rules, not boxes. Cards only in Work.
- Radius: 0.5rem buttons, 0.75rem photos and cards. The only pill is the header on scroll.
- Shadows: the floating header and the phone frames in Work, which stand in front of their card.
- Shared code is dark because it is the point the owner wants remembered. Bars show the counted share of each codebase; an app without a count gets no bar.
- Speaking photos keep their own ratios (6:5 and 4:5), with columns in the same proportion so they stand at one height. With a third talk, revisit the grid.
- Social media: heading and accounts on top, then four video covers cropped to 4:5 (the area Instagram shows), two across on phones and four on desktop. The covers bring their own colors; nothing is drawn over them.

## Work grid (owner decision, 2026-12-24, reference: garryaudie.com)

- Six cover cards at 4:5, three columns, two from 640px, one on phones (`Work.astro`). Cards are allowed here because each project is one picture you scan and open; every other list stays on rules.
- Text sits on flat colour above the picture, never over a screenshot. Each card: category, name, two sourced facts.
- Grounds are palette tokens only (forest, night, mist, paper-deep), placed so no two neighbours match. The apps bring their own colour.
- Covers differ by content: two phones, one phone, or a drawing where there is no screenshot (rules into an AI tool; a route to a patient). Drawings live in `CoverArt.astro` and may use lime for the one line that matters.
- The corner arrow is always visible and means something: right opens a project page, up and out opens Google Play.
- The full story is on the project page (`Project.astro`, `/work/<slug>/` and `/id/proyek/<slug>/`).

## Motion

All motion lives in `src/styles/global.css`, triggered by the reveal observer in `Base.astro`. Everything is gated on `.js` so the page is complete without JavaScript, everything stops under `prefers-reduced-motion`, no library, and nothing loops.

- Intro: the highlighter is drawn once, left to right.
- Section titles rise out of a mask; drawings draw themselves once; shared-code bars grow to their share.
- Header: lifts into a floating pill on scroll with a reading-progress line (CSS scroll timelines, no fallback needed).
- ID/EN switch: cross-document view transition, header held still.
- Build gotcha: the CSS minifier folds `animation-timeline` into the `animation` shorthand, which browsers reject. Keep the timeline in a rule with a different selector from the one that sets `animation`.
