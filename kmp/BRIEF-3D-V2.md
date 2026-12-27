# Brief: KMP 3D scene, version 2

Agreed with the owner on 2026-12-27, after they saw version 1. This amends `BRIEF-3D.md`: whatever is not mentioned here still holds (audience, copy, languages, facts, fallbacks, accessibility, performance rules, no push or deploy).

Design read: landing page for CTOs and tech leads weighing KMP, a tactile white product model with orange as shared Kotlin, dial ENERGY 2 / RHYTHM 3 / MOTION 3.

## Why

Version 1 explains well but looks flat: materials without light on them, one camera angle for all six scenes, and the same text-left, object-right layout every time.

## References (borrow the idea, never the look)

| Reference | Idea to borrow |
|---|---|
| Tridimensi, "3D Landing Page" (dribbble.com/shots/27480449) | One core, and things that really plug into it |
| Duxica, "Data Analysis Landing Page" (dribbble.com/shots/21018754) | The scene fills the page; data travels on a rail to its destination |
| Ace Design, "Mattered" (dribbble.com/shots/25492452) | An all-white scene that has depth through relief, material and light |

Do not copy their shapes, layouts, type or copy. White page, ink and orange stay. No dark theme, no glow, no glass, no bloom, no grid background.

## What changes

### 1. The scene fills the width

On wide screens the canvas spans the whole viewport and is pinned. Text sits on it in calm white areas that each composition leaves free on purpose. Text never overlaps an object, at any size from 900px up, and keeps AA contrast.

On narrow screens it stays as in version 1: canvas in the top half, text below, camera refitted per scene.

### 2. Each scene has its own composition and camera

The composition itself should tell the story:

| # | Composition (wide) | Camera |
|---|---|---|
| 1 | Headline left. The docked model right, larger than in version 1, clearly the hero | Three-quarter, slightly low, so it has presence |
| 2 | The two stacks move far apart, one on each side, with the text between them. The distance is the message | Straight on, calm, symmetrical |
| 3 | Close on the seam where the two network layers join and turn orange. Text beside it | Near and low |
| 4 | Core in the middle, one rail to each phone. Text above or below | High three-quarter, so both rails read |
| 5 | Text left. Parts plug into the outer sides of the phones where there is room, each with its own connector | Turned to the side, so the plugs show |
| 6 | Symmetrical, both phones equal, switch and text centred near them | Straight on |

Moves between scenes are one continuous camera path. Each scene still holds still while its text is being read, and still plays backwards.

### 3. Things plug in

The core has real sockets. Phones have a matching connector and seat into them with a small, firm settle, no bounce. Platform parts plug into the phones. Layers have visible joints. Orange may show inside sockets and joints where shared code connects. It is a painted surface, not a light.

### 4. Data travels

In scene 4 one packet leaves the core, splits in two, and both halves reach the phones at the same moment. Then both room lists fill together. It is tied to scroll like everything else, so nothing loops. In scene 5 the same packet passes through one platform part, to show the interface.

### 5. Material and light

Soft matte plastic with a slight sheen, rounded edges that catch the light, soft contact shadows, and a shallow white relief on the ground (the rails are grooves in it). The ground melts into the page with no visible edge. The front face of the core still reads as `#ff5a1f`.

### 6. The code panel is drawn once

(Removed after the review of 2026-12-27.) When the code panel first scrolls well into view, play the `transitions-ui-generation` effect on it once (variant `ui`, mode `skeleton`). Nowhere else, never on tab or switch changes, and never when motion is off. Keep the effect monochrome and unmodified, keep its licence note, and load it only when the panel is near. If anything fails, the panel is simply visible.

## Limits

- 3D JavaScript at most 200 KB brotli. The generation effect is separate, lazy, at most 45 KB brotli.
- The canvas is now much larger: cap the pixel ratio so 1440x900 at 2x stays at 60 fps, and lower it by itself when frames run long. Still no frames while idle.
- Labels stay readable. In every scene the platform names and the layer or part being discussed can be read at 360px.
- All fallbacks work as before. Stills, sizes and both share images are rendered again from the new scene.
- Tab order, headings and links are unchanged. The canvas takes no pointer events, so text on it can be selected and links clicked.
