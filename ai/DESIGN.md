# AI page (ai.iqbalwork.com), sample

Look chosen by the owner on 2026-12-27 from three sketches: overhead projector sheets. It replaces the board-and-paper draft, which the owner found too generic and too still. It does not follow the root DESIGN.md.

- Readers: event organisers first, then teams and companies.
- World: a plum hall `#24102e`, a lit screen `#fcfbfe`, tinted films that multiply where they overlap (cyan `#9be7ff`, pink `#ffc1dd`, mint `#bdf0c4`, yellow `#ffe27a`), and one amber `#ffb000` that means "invite him". Square corners; films and mounts are tilted a degree or so.
- Type: Bricolage Grotesque only (`wdth.css`): condensed and heavy for headlines, normal width for text.
- Signature: the projector in the hero. Four steps lay context sheets on the screen and the answer changes. CSS does the states (`:has`); a small inline script lays them once on load.
- The harness repeats the motif: three input films gather into a stack as they scroll into view.
- Motion uses the transitions-polish tokens in `styles.css`. A sheet slides in from off the screen in 500ms and lifts in 350ms; the old answer leaves in 150ms and the new one arrives in 500ms. Empty places on the screen are dashed outlines. Without script or with reduced motion, every sheet is already laid.
- Facts, videos, talks and contact details come from `src/data`; page-only copy is in `content.ts`. The coffee shop example is made up and says so.

## Before publishing

- Replace the dashed class slots with real classes, or delete them.
- Open each linked slide deck once and check that it opens signed out and that its title matches. The titles were taken from the links. The owner cleared the Gamma decks for public use on 2026-12-27.
- Confirm the favicon (`public/favicon.svg`, two overlapping films). It is a proposal.
- Remove `noindex` in `Landing.astro`, add share images (`og.png`, `og-id.png`) and their meta tags.
- Then shorten the AI section on the home page to a summary with a link here, and drop `HarnessFlow` there.
