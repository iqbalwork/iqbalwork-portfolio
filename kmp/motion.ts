// Motion for the KMP page. Runs only when <html> has .motion (set in Landing.astro unless the reader
// prefers reduced motion). Without it every element is already in its final state.
const root = document.documentElement;
(window as unknown as { __motion: boolean }).__motion = true;

// The header stays within reach: it leaves as the reader scrolls down and returns as they scroll up.
root.classList.add('live');
const top = document.querySelector<HTMLElement>('.top')!;
const menu = document.querySelector<HTMLElement>('#menu')!;
let before = scrollY;
// While tabbing it stays away, or it would cover the element that has just been focused.
let tabbing = false;
addEventListener('keydown', (e) => { if (e.key === 'Tab') tabbing = true; });
for (const type of ['wheel', 'touchstart', 'pointerdown']) addEventListener(type, () => { tabbing = false; }, { passive: true });
const header = () => {
  // Clamped, so the bounce at either end of the page does not count as scrolling back.
  const y = Math.min(Math.max(0, scrollY), root.scrollHeight - innerHeight);
  const past = y > top.offsetHeight;
  if (past && Math.abs(y - before) < 6) return;
  top.classList.toggle('over', y > 8);
  top.classList.toggle('away', past && (y > before || tabbing));
  before = y;
};
addEventListener('scroll', header, { passive: true });
menu.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a') && 'popover' in menu) menu.hidePopover();
});

if (root.classList.contains('motion')) {
  const clamp = (n: number) => Math.min(1, Math.max(0, n));

  // Elements that arrive once, when they are reached.
  const count = (el: HTMLElement) => {
    const end = Number(el.dataset.count);
    const start = performance.now();
    const step = (now: number) => {
      const k = clamp((now - start) / 1100);
      el.textContent = el.dataset.template!.replace('{n}', String(Math.round(end * (1 - (1 - k) ** 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        e.target.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
        seen.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  document.querySelectorAll('[data-in]').forEach((el) => seen.observe(el));

  // Values that follow the scroll position: --p from 0 to 1.
  const scrubbed = [...document.querySelectorAll<HTMLElement>('[data-scrub]')];
  let queued = false;
  const update = () => {
    queued = false;
    const h = window.innerHeight;
    root.style.setProperty('--read', String(clamp(window.scrollY / (root.scrollHeight - h || 1))));
    for (const el of scrubbed) {
      // Progress as the element comes into view.
      const p = clamp((h - el.getBoundingClientRect().top) / (h * 0.7));
      el.style.setProperty('--p', p.toFixed(3));
    }
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}

// The 3D scene loads after the text has painted. If it cannot, the stills come back.
if (root.classList.contains('three')) {
  const stills = () => root.classList.remove('three');
  requestAnimationFrame(() =>
    setTimeout(() => {
      import('./scene/mount').then((m) => m.mount(root)).catch(stills);
    }),
  );
}

export {};
