// Connects the stage to the page: scroll position, the switch, the pointer, the canvas size and where the
// text sits. Frames are requested only while something is still moving.
import { createStage, type Wide } from './stage';
import type { Strings } from './textures';

/** How much of a screen a text takes to fade, in place, before and after it rests. In styles.css as 24svh. */
const FADE = 0.24;

export async function mount(root: HTMLElement) {
  const story = document.querySelector<HTMLElement>('.story')!;
  const view = story.querySelector<HTMLElement>('.view')!;
  const canvas = view.querySelector('canvas')!;
  const header = document.querySelector<HTMLElement>('.top')!;
  const steps = [...story.querySelectorAll<HTMLElement>('.step')];
  const holds = steps.map((s) => s.querySelector<HTMLElement>('.hold')!);
  const texts = steps.map((s) => s.querySelector<HTMLElement>('.text')!);
  const ui = document.querySelector<HTMLInputElement>('#m-ui')!;
  // The same tests as the layouts in styles.css.
  const wide = matchMedia('(min-width: 56.25em) and (min-height: 31.3125em)');
  const short = matchMedia('(min-width: 37.5em) and (max-height: 31.25em)');

  await Promise.all(['500', '750', '800'].map((w) => document.fonts.load(`${w} 40px 'Schibsted Grotesk Variable'`)));
  if (!root.classList.contains('three')) return;
  const stage = createStage(canvas, JSON.parse(canvas.dataset.strings!) as Strings);
  // For scripts/make-kmp-stills.mjs, which renders the stills from this same stage.
  Object.assign(canvas, { stage });

  const want = { p: 0, mode: ui.checked ? 1 : 0, flow4: 0, flow5: 0, x: 0, y: 0 };
  const now = { ...want };
  const keys = Object.keys(want) as (keyof typeof want)[];
  let frame = 0;
  let last = 0;
  let visible = true;
  // The camera is worked out from the canvas size, so nothing can be drawn before there is one.
  let sized = false;
  let dead = false;
  let ratio = 1;
  let slow = 0;
  let plain = false;

  const bare = (text: HTMLElement) => {
    text.style.opacity = text.style.pointerEvents = '';
  };

  /**
   * Scroll position as scene numbers. Each scene holds still while its text is being read: on wide
   * screens for as long as the text is pinned and fully shown, elsewhere for the middle of its way.
   */
  const measure = () => {
    const boxes = steps.map((s) => s.getBoundingClientRect());
    const last = steps.length - 1;
    // Pixels still to scroll until each scene comes to rest, and until it moves on. Negative once passed.
    let rests: { start: number; end: number }[];
    if (wide.matches) {
      const fade = FADE * innerHeight;
      rests = boxes.map((r, i) => ({ start: r.top + (i ? fade : 0), end: r.bottom - innerHeight - (i < last ? fade : 0) }));
    } else {
      const from = short.matches ? 0 : view.getBoundingClientRect().height;
      const centres = boxes.map((r) => r.top + r.height / 2 - (from + innerHeight) / 2);
      rests = centres.map((c, i) => {
        const half = 0.18 * (centres[i + 1] - c || c - centres[i - 1]);
        return { start: c - half, end: c + half };
      });
    }
    let i = 0;
    while (i < last && rests[i + 1].start <= 0) i++;
    const { end } = rests[i];
    const p = i < last && end < 0 ? i + -end / (rests[i + 1].start - end) : i;
    const flow = (k: number) => Math.min(1, Math.max(0, -rests[k].start / (rests[k].end - rests[k].start)));
    texts.forEach((text, k) => {
      if (!wide.matches) return bare(text);
      // The hero is at rest before the page is scrolled, and the last scene stays until it leaves.
      const off = Math.max(k ? rests[k].start : 0, k < last ? -rests[k].end : 0) / innerHeight;
      const shown = Math.min(1, Math.max(0, (FADE - off) / (FADE - 0.06)));
      text.style.opacity = String(shown);
      // Links and controls that cannot be seen cannot be clicked either.
      text.style.pointerEvents = shown < 0.5 ? 'none' : '';
    });
    return { p, flow4: flow(3), flow5: flow(4) };
  };

  /** Where each scene's text rests, relative to the canvas. */
  const layout = (): Wide => {
    if (!wide.matches) return null;
    return {
      head: header.offsetHeight,
      texts: texts.map((t, i) => {
        const a = t.getBoundingClientRect();
        const b = holds[i].getBoundingClientRect();
        return { left: a.left - b.left, right: a.right - b.left, top: a.top - b.top, bottom: a.bottom - b.top };
      }),
    };
  };

  const draw = (time: number) => {
    frame = 0;
    const gap = last ? time - last : 0;
    const dt = gap ? Math.min(0.05, gap / 1000) : 1 / 60;
    last = time;
    const k = 1 - Math.exp(-dt * 11);
    let moving = false;
    for (const key of keys) {
      const left = want[key] - now[key];
      if (Math.abs(left) < 0.002) now[key] = want[key];
      else {
        now[key] += left * k;
        moving = true;
      }
    }
    // Frames running long, again and again: draw fewer pixels from now on. It never goes back up.
    slow = gap > 24 ? slow + 1 : Math.max(0, slow - 1);
    // Still slow at the lowest ratio: the glass stops refracting.
    if (slow > 12 && ratio > 1) {
      slow = 0;
      ratio = Math.max(1, ratio - 0.25);
      stage.resize(canvas.clientWidth, canvas.clientHeight, ratio, layout());
    } else if (slow > 12 && !plain) {
      plain = true;
      slow = 0;
      stage.cheap();
    }
    stage.render(now, now.x, now.y);
    view.classList.add('ready');
    if (moving) wake();
    else last = 0;
  };
  const wake = () => {
    if (!frame && sized && visible && !dead && !document.hidden) frame = requestAnimationFrame(draw);
  };

  const scroll = () => {
    const next = measure();
    if (next.p === want.p && next.flow4 === want.flow4 && next.flow5 === want.flow5) return;
    Object.assign(want, next);
    wake();
  };
  const size = () => {
    root.style.setProperty('--head', `${header.offsetHeight}px`);
    root.style.setProperty('--over', `${Math.min(0, innerHeight - holds[0].offsetHeight)}px`);
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    // At most 2, and no more than about 3.6 million pixels.
    ratio = Math.min(devicePixelRatio, wide.matches ? 2 : 1.5, Math.sqrt(3.6e6 / (w * h)));
    stage.resize(w, h, ratio, layout());
    sized = true;
    Object.assign(want, measure());
    // Resizing clears the canvas, so draw in the same frame.
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (visible) draw(performance.now());
  };

  Object.assign(want, measure());
  Object.assign(now, want);
  const resizer = new ResizeObserver(size);
  resizer.observe(canvas);
  // The text moves the composition, so a change in its height counts as a resize.
  texts.forEach((t) => resizer.observe(t));
  const watcher = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) {
      Object.assign(want, measure());
      wake();
    }
  });
  watcher.observe(view);
  addEventListener('scroll', scroll, { passive: true });
  // Keyboard focus can land on a scene that is not on screen yet, where its text is still faded out.
  story.addEventListener('focusin', (e) => {
    const i = texts.findIndex((t) => t.contains(e.target as Node));
    if (i < 0 || !wide.matches || Number(texts[i].style.opacity || 1) > 0.99 || !(e.target as Element).matches(':focus-visible')) return;
    steps[i].scrollIntoView({ block: i ? 'center' : 'start', behavior: 'instant' });
  });
  document.querySelectorAll('input[name="mode"]').forEach((input) =>
    input.addEventListener('change', () => {
      want.mode = ui.checked ? 1 : 0;
      wake();
    }),
  );
  document.addEventListener('visibilitychange', () => {
    last = 0;
    wake();
  });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener(
      'pointermove',
      (e) => {
        if (!visible) return;
        want.x = e.clientX / innerWidth - 0.5;
        want.y = e.clientY / innerHeight - 0.5;
        wake();
      },
      { passive: true },
    );
  }
  canvas.addEventListener('webglcontextlost', () => {
    dead = true;
    cancelAnimationFrame(frame);
    resizer.disconnect();
    watcher.disconnect();
    view.classList.remove('ready');
    root.classList.remove('three');
    texts.forEach(bare);
    stage.dispose();
  });
}
