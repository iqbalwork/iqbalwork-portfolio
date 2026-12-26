# Design

Direction: the look of the GTA VI website (rockstargames.com/VI), asked for by the owner on 2026-12-26 ("gw pengen web style nya kaya GTA 6"). Taken from it: dusk indigo ground, sunset skies, a wall of slanted panels, condensed cream capitals, full-screen pictures that slide over each other, pastel pill buttons. Not taken: any picture, character, logo, font (ArtDeco) or text of Rockstar. Every scene is drawn in this repo, and shows Bandung or one of the owner's apps.

Overrides on record (antislop): the purple to pink sunset (R-01), the likeness to a known site (R-30) and the dark ground (R-21) are the owner's explicit request. They hold for this site only.

Kept from the scroll story it replaces (same day): one line of code per chapter, an opening animation, "simple layout, rich motion". When a chapter feels flat, add movement, not another column, picture or box. An object that follows the reader through the page was tried and dropped; do not bring it back. The old version is in `git stash` ("Portfolio: scroll story with giant words").

Dials: ENERGY 3 / RHYTHM 2 / MOTION 3 on the home page. Project pages stay at 1 / 2 / 2.

## Palette (tokens in `src/styles/global.css`)

| Token | Hex | Role |
|---|---|---|
| ground | #0c0d1b | page ground, text on pink and peach |
| panel | #1a1a32 | cards, the social media chapter |
| dusk | #26244a | top of the opening, language picker |
| deep | #07070f | footer, phone frames |
| ink | #fdf6ee | text |
| ink-soft, lavender | #c9c2e8 | secondary text |
| pink | #ffb2c6 | the core colour: buttons, labels, links, the menu marker |
| rose | #ff94b0 | hover on pink |
| peach | #ffe3b3 | the accent: titles and the value in the code line |

Skies are gradients in `scene/Defs.astro` (dusk, rose, night, crimson, aqua) and belong to pictures only. The sunset gradient outside a picture marks two things: the counted share of shared code and the current job.

## Type

- Bricolage Grotesque (variable, wdth axis): `.title` is condensed capitals in peach, `.poster-title` is wide, tracked capitals for the full-screen posters. "iOS" keeps its spelling (`story/Caps.astro`).
- Inter for text and UI.
- JetBrains Mono only for code and file paths.

## Identity motif

One line of code per chapter (`story/Code.astro`). Its value changes as the reader scrolls, and the drawing in the chapter reacts: `door = Locked` turns `Open` and the pod door slides away. Why: this is how the owner builds screens in Jetpack Compose, state changes and the screen follows. The value sits in a peach block, so it is the part that catches the eye on every picture.

- JetBrains Mono, one line at a time, no window frame, prompt or other terminal costume.
- Names and values are the same in both languages and hidden from screen readers; the text beside them says the same in words.
- Values may only state what the site already says elsewhere (eight widgets, Engineer to Senior). No invented numbers.

## Scenes and chapters

`scene/Scene.astro` holds the pictures (1600 x 900 SVG, subject at 62% from the left), `scene/draw.ts` works out buildings, palms and arches, `scene/Defs.astro` holds shared colours and shapes. A scene repeats in the wall of the opening through its `view` crop.

| Chapter | Scene | Code line | What changes |
|---|---|---|---|
| Opening | wall of 7 panels (5 on phones) with his portrait and a talk photo, name on top | `portfolio.visible`: false, true | the wall comes together |
| Bandung (intro text) | Gedung Sate, Tangkuban Perahu, Pasupati bridge | none | layers rise |
| Shared code | two phones in the city | `targets`: [Android], [Android, iOS] | the iOS phone lights up |
| Bobobox (3 steps) | pods | `door`, `light`, `app` | door slides, light on, all rooms light up |
| Quran Belajar Indonesia | Mushaf by arched windows | `textSize`: Small, Large | the page grows |
| PSC 119 and Buku Dokter | street with hospital | `ambulance`: OnTheWay, Arrived | the ambulance drives in |
| Robithoh | mosque under a crescent | `widgets`: 0, 8 | eight windows light up |
| CoPrompt | teleprompter on stage | `prompter`: Paused, Scrolling | the script scrolls, lights on |
| AI | sunglasses | `context`: null, TeamRules | the lenses show the sunset |
| Experience | road to the sun | `level`: Engineer, Senior | none |
| Speaking, Social media | photos and video covers, no drawing | `mic`, `video` | the covers are dealt one by one |
| Work with me | the Bandung scene at night | `chat`: Closed, Open | the windows light up |

- Page order: Intro, Shared code, Work, AI, Experience, Speaking, Social media, Work with me. The menu lists the same sections in the same order. The last one is the only section that offers work.
- Photos of the owner keep their content; only a soft evening tint lies over the two in the wall.

## Composition

- One left edge for the whole page (`.bleed`, header and footer included).
- A full-screen chapter is one picture, copy on the left, dark behind the copy (`.sc-art::after`; on phones `.sc-text::before`, which follows the copy however long it is). Text never sits on a bare picture. On phones the picture is on top.
- The slant of the wall comes back once, on the talk photos.
- Work opens with an index list, so a reader in a hurry can open a project without the ride.
- Radius: pills for buttons, 1.5rem cards, 1rem video covers. Slanted photos have none.
- Shared code: bars show the counted share of each codebase; an app without a count gets no bar. Other companies are text with source links, never logos.
- Full project stories stay on the project pages (`Project.astro`). Their drawings live in `CoverArt.astro`.

## Motion

Two layers. Shared motion for every page is in `src/styles/global.css` with the reveal observer in `Base.astro`. The home page story is `src/scripts/ride.ts` (under 100 lines, no library) with `src/styles/story.css`.

- Everything in the story is worked out from the scroll position, so menu jumps, the back button and resizing land in a valid state. Nothing loops. After the opening, nothing moves unless the reader scrolls.
- Opening (about 2 seconds): a dark screen types `portfolio.visible = false`, the value turns true, and the panels fly into the wall one by one, then the name lands. It plays on a first visit and on a reload at the top. Any scroll, tap or key ends it at once. The decision is in `Page.astro`, the frames in `story.css` (`.intro`).
- Leaving the opening: every panel leaves in its own direction while the name comes closer.
- Chapter: comes in as a rounded card, opens to the full width, holds for 60% of a screen, then dims and shrinks a little while the next one slides over it. Layers in a scene (`.ly`, `--d`) rise at their own speed.
- `ride.ts` sets `--e` (screens since it came into view), `--p` (progress while it holds), `--c` (how far the next chapter covers it), `data-step` and `data-on`, plus `.is-set` once a value has changed; the CSS does the drawing.
- States on `<html>`: `.ride` turns on pinning (set inline in `Page.astro`, only without reduced motion, removed after 4 seconds if the script never arrives); `.ride-ready` means the script runs, so pictures and code lines wait for their moment.
- Without JavaScript or with reduced motion: no pinning, no opening, every value final, every picture finished, all text readable. New chapters must look right in this state first.
- Chapters must fit a 360 x 640 phone in both languages. Screens under 600px high do not pin.
- Header: lifts into a floating pill on scroll (CSS scroll timelines, no fallback needed). The menu item of the section being read is underlined; the app chapters count as Work. On the home page the reading-progress line shows only where the menu is folded away, because beside the menu it pointed at the wrong item. ID/EN switch: cross-document view transition, header held still.
- Build gotcha: the CSS minifier folds `animation-timeline` into the `animation` shorthand, which browsers reject. Keep the timeline in a rule with a different selector from the one that sets `animation`.
