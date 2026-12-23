# Design

Recorded from the built site on 2026-12-19. Direction: editorial and warm, chosen by the owner.

Dials: ENERGY 2 / RHYTHM 2 / MOTION 3 (raised by the owner on 2026-12-22; see Motion below).

## Palette (tokens in `src/styles/global.css`)

| Token | Hex | Role |
|---|---|---|
| paper | #f2efe6 | page ground |
| paper-deep | #e8e3d4 | alternate band (proof ledger, services, process, FAQ), used at 50 to 60%; also the ground of one work card |
| ink | #14201a | text |
| ink-soft | #46524b | secondary text, 7:1 on paper |
| forest | #1d4a33 | the one core colour: buttons, links, results chips, contact band |
| forest-deep | #143726 | button hover, footer |
| lime | #c8f04f | single accent: highlighter stroke, top meter zone, primary action on dark bands. Never text on paper. |
| night | #0f1813 | readiness check band and hero code card |
| mist | #b9c6bd | secondary text on night |

## Type

- Bricolage Grotesque (variable, wdth axis) for headings, condensed with `font-stretch` 78 to 85%. This is the typographic half of the identity.
- Inter for text and UI.
- JetBrains Mono only for code and file paths.

## Identity motif

The lime highlighter stroke (`mark-lime`), used twice: the hero headline and the readiness-check recommendation. Do not spread it further.

## Composition

- Two-column sections, heading left (1fr) and content right (1.5fr), separated by hairline rules (`ink/15`). No card grids, except Work and Services (below).
- Lists use rules and a short forest dash or check, not boxes.
- Radius: 0.5rem buttons, 0.75rem large blocks (code card, meters, photo). No pills.
- Shadows: the hero code card, and the phone frames in Work, which stand in front of their card.

## Work grid (owner decision, 2026-12-24, reference: garryaudie.com)

- Six cover cards at 4:5, three columns, two from 640px, one on phones (`Work.astro`). Cards are allowed here because each project is one picture you scan and open; every other list stays on rules.
- Text sits on flat colour above the picture, never over a screenshot. Each card: category, name, two sourced facts.
- Grounds are palette tokens only (forest, night, mist, paper-deep), placed so no two neighbours match. The apps bring their own colour.
- Covers differ by content: two phones, one phone, or a drawing where there is no screenshot (rules into an AI tool; a route to a patient). Drawings live in `CoverArt.astro` and may use lime for the one line that matters.
- The corner arrow is always visible and means something: right opens a project page, up and out opens Google Play.
- The full story is on the project page (`Project.astro`, `/proyek/<slug>/` and `/en/work/<slug>/`).

## Service tiles (owner decision, 2026-12-24)

- Four picture tiles, two columns, one on phones (`Services.astro`). The closed tile holds only a scene, a short name and one line; summary, inclusions, fit, proof and the WhatsApp button open on click, one service at a time.
- The panel opens under its row, full width, and directly under its tile on phones. The open tile carries a forest ring so the panel has an owner.
- Scenes (`ServiceArt.astro`) show what the client ends up with: an assistant answering from their data, an idea becoming a web page and an app, code checked against team rules, one codebase on two phones. No sparkles or robots. Words inside them are examples from `ui.serviceArt`.
- Lime inside a scene marks the result (the answer, the release, the passed check).

## Components

- `btn-primary` (forest), `btn-line` (outlined forest), `btn-lime` (on dark bands only), `link-u` (underlined text link).
- Readiness meters: semicircle SVG gauges, needle rotates from -90 to +90 deg with a slight overshoot.

## Motion

All motion lives in `src/styles/global.css` (section "Motion package") plus two small counters in `Base.astro` and `Assessment.astro`. Rules: everything is gated on `.js` so the page is complete without JavaScript, everything stops under `prefers-reduced-motion`, no library. Loops are allowed only inside a `[data-ambient]` block, which runs only while it is on screen (observer in `Base.astro`).

- Hero: headline words rise in one by one (`.hw`), then the lime highlighter is drawn left to right (`.hero-mark`). Sub, actions and location follow (`.hero-in`); the portrait opens from an inset frame (`.hero-photo`).
- Results band: figures count up from zero on first view (`[data-count]`, sr-only twin holds the real value); the four cells arrive in sequence.
- Lists: problem rows stagger by column; service panels rise in when opened.
- Readiness check: needle springs past and settles; the score counts up with it.
- Header: shadow and blur once scrolled, forest reading-progress line (CSS scroll timelines, no fallback needed).
- ID/EN switch: cross-document view transition, header held still.
- Second pass (2026-12-22, owner asked for a livelier page): hero status card cycling through the harness steps (`HeroCard.astro`); projects-and-stack marquee under the results band (`Marquee.astro`); the AI harness flow with particles running along the wires (`HarnessFlow.astro`, vertical version below md); a moving scene per service (`ServiceArt.astro`); the Services and Work intros light up word by word on scroll (`ScrollWords.astro`, CSS scroll timelines); FAQ answers open by height.
- Build gotcha: the CSS minifier folds `animation-timeline` into the `animation` shorthand, which browsers reject. Keep the timeline in a rule with a different selector from the one that sets `animation`.
- Third pass (2026-12-22, from the Buildify reference): a prompt box in the hero and the contact band (`PromptBox.astro`) whose placeholder types out example problems and whose send button opens WhatsApp with the visitor's words (plain GET form to wa.me without JS); the header lifts into a floating pill on scroll; process steps draw their top rule and raise a large step number; testimonials drift at different speeds (ready for when testimonials are added).
