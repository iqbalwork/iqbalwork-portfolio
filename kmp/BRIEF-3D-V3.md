# Brief: KMP page, version 3 (colour and glass)

Asked for by the owner on 2026-12-27, after approving version 2: the black and white page is right, now add the Kotlin Multiplatform gradient as the accent, carried by Material colour and Liquid Glass. This amends `BRIEF-3D-V2.md`. Compositions, cameras, copy, languages, facts, fallbacks and limits stay.

Design read: landing page for CTOs and tech leads weighing KMP, a black and white page with one glass core in the Kotlin Multiplatform gradient, dial ENERGY 2 / RHYTHM 3 / MOTION 3.

## Colour

The gradient of the Kotlin Multiplatform logo, read from kotlinlang.org/images/multiplatform/hero/logo.svg:

- `#37bcfd` at 0, `#7f52ff` at 58%, `#c711e1` at 100%.

It replaces orange everywhere. No orange is left. Everything else is white, ink and neutral grey: the green on the Android screen and the blue on the iOS screen go too.

**What it means:** the gradient is shared Kotlin, and what shared Kotlin delivers. Where nothing is shared, there is no colour.

Do not use the Kotlin or KMP logo or its K shape.

## Two materials, one gradient

Each platform shows the same shared result in its own language. That is the message of the page.

- **Android: Material colour.** Tonal roles made from the gradient, as Material 3 does from a seed: light tonal containers for the room cards, a stronger filled tone for the small control, flat and opaque, no gloss.
- **iOS: Liquid Glass.** Room rows as clear rounded glass panels floating over a soft wash of the gradient: bright rim, a slight refraction or lens at the edges, a soft highlight. Text stays ink and sharp.
- **The core: Liquid Glass in 3D.** A thick, clear, rounded glass block with the gradient running through it from blue to magenta. What is behind and inside it (sockets, connectors, the ground) bends through it. Bright rim, coloured light in the contact shadow on the ground. It must read as glass, not as painted plastic, and still be easy to see on white.

## Scene by scene

| # | Colour |
|---|---|
| 1 | Glass core, Material Android screen, Liquid Glass iOS screen. The strongest frame |
| 2 | No colour at all: grey layers, both screens in neutral greys. Nothing is shared yet |
| 3 | The joined network layer turns to gradient glass, the rest stays grey |
| 4 | Glass core and glass packets. When they arrive, the docks turn to glass and each screen fills in its own material |
| 5 | As scene 1. The platform parts stay white and matte, since they are native. Only links and packet carry the gradient |
| 6 | Logic only: as scene 1. Logic and screens: both phones show the same Material screen, and their frames take the gradient |

Changes between grey and glass must be smooth, also backwards, with no pop.

## On the page

An accent, not a repaint. At most these:

- Reading progress bar, selected code tab, the shared-code meter, the "done" status badge: gradient.
- The switch in scene 6: a Liquid Glass control whose thumb slides. This is the only `backdrop-filter` on the page.
- The contact section: ink instead of orange, white text, and its main button in the gradient.
- Text links: a dark violet from the same family.

Main buttons elsewhere stay ink. No gradient text, no coloured glow, no blobs, no gradient section backgrounds.

## Limits

- Contrast AA everywhere. White text only on the violet to magenta part (`#7f52ff` to `#c711e1`), never on the blue part. Labels on glass must stay readable whatever is behind them.
- 3D JavaScript at most 200 KB brotli. 60 fps at 1440x900 at 2x. If frames run long, lower the pixel ratio first, then drop refraction for a cheaper glass that looks close. Test that path too.
- `prefers-reduced-transparency` and browsers without `backdrop-filter` get a solid switch. Forced colours keep the selected state visible.
- Alt texts must no longer say orange, in both languages.
- Stills and both share images are rendered again, and match the live scene.
