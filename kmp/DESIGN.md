# KMP page (kmp.iqbalwork.com)

A look of its own, chosen by the owner on 2026-12-27 as "a modern tech product landing page with phone mockups and code". It does not follow the root DESIGN.md.

- Readers: CTOs and tech leads weighing Kotlin Multiplatform. English at `/`, Indonesian at `/id/`.
- Colour: white page, ink `#101522`, and orange `#ff5a1f`, which means "shared Kotlin" or the call to talk. Light only.
- Type: Schibsted Grotesk; JetBrains Mono for code only.
- Signature: the switch between "logic only" and "logic and screens". The orange band behind the two phones rises and the code changes. CSS only (`:has`), no script.
- Motion is high (owner, 2026-12-27: "not enough animation"), and each moving thing says something. The two focal ones: the run (code, signal, both apps fill at the same moment) and the merge (two copies of the logic slide into one as you scroll). Nothing loops. `motion.ts` sets the state; `.motion` on `<html>` gates every hidden start.
- The phones and code in the hero are an example and say so. Real screenshots appear only under "Where I use it".
- Facts, percentages, talks and contact details come from `src/data`; page-only copy is in `content.ts`. Both languages carry the same facts.
