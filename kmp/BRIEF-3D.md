# Brief: 3D redesign of the KMP page

Agreed with the owner on 2026-12-27, after two rounds of questions. Branch: `kmp-3d`.

## Goal

The 3D scene explains Kotlin Multiplatform. It is not decoration. One Three.js scene follows the scroll from the hero to scene 6. The rest of the page (code panel, projects, checklist, talks, contact) stays 2D.

Readers stay CTOs and tech leads. The goal stays a WhatsApp chat about a migration. Project facts do not change.

## Look

- White page, ink `#101522`, and orange `#ff5a1f`, which always and only means "shared Kotlin" (or the contact section, as now). Light only.
- Matte objects, soft shadows, rounded edges. Clean and stylised, not photorealistic. No glow, glass, gradients, particles or bloom.
- Generic phones. No Android, Apple or Kotlin logos; the names are written as text. The two phones may differ slightly in corner radius, as the CSS phones do now.
- Everything is built in code with Three.js. No model files, no loaders, no third-party assets.

## The object

Two phones, Android on the left and iOS on the right. Each comes apart into four slabs, top to bottom: screen, business rules, data, network. The three logic slabs exist twice at first, then become one orange core that sits under both phones.

Labels on the slabs are readable, use Schibsted Grotesk (wait for the font before drawing), and follow the page language. The same words are always present as real text in the step beside the canvas.

The phone screens show the existing "Rooms" / "Kamar" example, with the existing "example" label visible near the scene. In "logic only" each screen has its platform's look, as in `Phone.astro`. In "logic and screens" both show the same orange-edged Compose screen. Never put Bobobox screenshots on these phones.

## Scenes and copy

Scene 1 keeps the current headline, lead and two buttons.

| # | In 3D | English | Indonesian |
|---|---|---|---|
| 1 | Both phones stand on the orange core, visible in the first viewport | current headline and lead | current headline and lead |
| 2 | The phones come apart. The logic slabs are twins, and grey | **Without KMP, the logic is written twice** / Android and iOS each have their own networking, data and business rules. Every change is made twice. | **Tanpa KMP, logikanya ditulis dua kali** / Android dan iOS punya kode jaringan, data, dan aturan bisnis masing-masing. Setiap perubahan dikerjakan dua kali. |
| 3 | The network twins merge first and turn orange, then data, then business rules | **Move one layer at a time** / Networking can go first while the rest of both apps stays as it is. | **Pindahkan satu lapisan dulu** / Jaringan bisa duluan, sementara bagian lain di kedua aplikasi tetap seperti semula. |
| 4 | The core docks into both phones and both screens fill at the same moment | **Both apps run the same logic** / Android uses it as a Kotlin library. iOS receives it as a framework it can call from Swift. | **Kedua aplikasi menjalankan logika yang sama** / Android memakainya sebagai library Kotlin. iOS menerimanya sebagai framework yang bisa dipanggil dari Swift. |
| 5 | Camera, Bluetooth and payment parts attach to each phone, joined to the core by a visible link | **Platform features stay native** / Shared code calls the camera, Bluetooth and payments through an interface you define. Store releases stay separate too. | **Fitur platform tetap native** / Kode bersama memanggil kamera, Bluetooth, dan pembayaran lewat interface yang Anda tentukan. Rilis ke tiap store juga tetap terpisah. |
| 6 | The switch turns the screen slabs orange | **You choose how much to share** / the current `logicNote` and `uiNote` | **Seberapa banyak yang dibagi, Anda yang tentukan** / the current `logicNote` and `uiNote` |

Directly below scene 6: the current code panel, driven by the same switch, with its Shared / Android / iOS tabs.

Removed: the CSS phones, the "Run on both" button, the old two-lane merge, and the two-column "Written once / Stays with each platform" list. The nav item "What gets shared" (`#how`) points to scene 2.

## Behaviour

- Native scrolling. No scroll hijacking, no snapping, no smooth-scroll library. The scene state is a pure function of scroll progress plus the switch, so scrolling back plays it in reverse.
- Interaction: the switch in scene 6, and a slight tilt that follows the pointer (`(hover: hover) and (pointer: fine)` only). No drag, no orbit.
- Wide screens (900px and up): text on the left, canvas pinned on the right. At 1024x768 and 1440x900 the headline, both buttons and both whole phones fit in the first viewport.
- Narrow screens: the canvas is pinned to roughly the top half (use `svh`), and text passes below it without ever sliding visibly behind it. The camera is refitted so both phones fit at 360px. No horizontal overflow at 360px.
- Tap targets are at least 44px. Everything works by keyboard with a visible focus outline. The canvas is `aria-hidden`; the steps are real headings and paragraphs.

## When 3D cannot run

No JavaScript, no WebGL, a failed chunk, a lost context, or `prefers-reduced-motion: reduce`: the page shows one still image per scene, inline beside or above its text, with nothing pinned and no large empty gaps. The switch and code tabs still work, because they are CSS (`:has`). Scene 6 has two stills, one per switch position.

Stills are WebP files rendered from the real scene, per language, by a script in `scripts/`. The scene 1 still is also the poster: it shows at once and stays until the canvas has drawn its first frame, without a layout shift.

`og.png` and `og-id.png` are remade with the new scene, 1200x630.

## Performance

- Text and the hero still paint first. Three.js is a dynamic import that starts after that.
- All JavaScript for the 3D part: at most 200 KB brotli, measured on the build.
- Render on demand: no frames while nothing changes, the scene is off screen, or the tab is hidden.
- Pixel ratio capped at 2, and at 1.5 on narrow screens. Few draw calls, one shadow-casting light, shared geometries and materials.
- Target 60 fps on desktop, at least 30 fps on a mid-range Android phone.

## Done means

- `npm run build:kmp` passes with 0 errors, and `npm run build` still passes.
- English and Indonesian carry the same facts.
- `kmp/DESIGN.md`, `README.md` and the comments in touched files describe the new page. Dead code, copy and CSS from the old hero and merge are gone.
- Nothing is pushed or deployed. The owner tests on a real phone first.
