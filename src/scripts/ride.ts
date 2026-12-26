/*
  The scroll story. Each chapter has one line of code; scrolling changes its value and the drawing reacts (story.css).

  Everything is worked out from the scroll position alone, so jumping with the menu, the back button or a resize
  always lands in a valid state. It runs only when <html> has .ride (set in Page.astro, never under reduced motion).
*/
const root = document.documentElement;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

if (root.classList.contains('ride')) {
  const scenes = [...document.querySelectorAll<HTMLElement>('[data-scene]')].map((el) => ({
    el,
    kind: el.dataset.scene, // hero and card hold still on screen; flow scrolls past
    steps: Number(el.dataset.steps ?? 0),
    at: Number(el.dataset.at ?? 0.6), // screens since entering at which the value changes
    lines: [...el.querySelectorAll<HTMLElement>('.code')],
    last: -1,
  }));
  let frame = 0;

  const tick = () => {
    frame = 0;
    const vh = innerHeight;
    // Read everything first, then write.
    const rects = scenes.map((s) => s.el.getBoundingClientRect());

    scenes.forEach((s, i) => {
      const r = rects[i];
      if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
      // --e: screens since it came into view. --p: progress while it holds still. --c: how far the next chapter covers it.
      const hold = Math.max(1, r.height - vh * (s.kind === 'card' ? 2 : 1));
      const e = clamp((vh - r.top) / vh, 0, 3);
      const p = s.kind === 'flow' ? clamp((vh - r.top) / (vh + r.height)) : clamp(-r.top / hold);
      const c = s.kind === 'card' ? clamp((-r.top - hold) / vh) : 0;
      if (Math.abs(p + e + c - s.last) >= 0.0004) {
        s.last = p + e + c;
        s.el.style.setProperty('--p', p.toFixed(4));
        s.el.style.setProperty('--e', e.toFixed(4));
        s.el.style.setProperty('--c', c.toFixed(4));
      }
      const set = e >= s.at;
      if (s.steps) {
        // Each step first shows the old value, then changes it a third of the way in.
        const done = set ? Math.min(s.steps, Math.floor(p * s.steps + 0.67)) : 0;
        s.el.dataset.step = String(Math.min(s.steps - 1, Math.floor(p * s.steps)));
        s.el.dataset.on = String(done);
        s.lines.forEach((l, n) => l.classList.toggle('is-set', n < done));
        return;
      }
      s.el.classList.toggle('is-set', set);
      if (s.kind !== 'hero') s.lines.forEach((l) => l.classList.toggle('is-set', set));
    });
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(tick); };

  tick();
  root.classList.add('ride-ready');
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('load', schedule);
  document.fonts?.ready.then(schedule);
}
(window as unknown as { __rideReady: boolean }).__rideReady = true;
