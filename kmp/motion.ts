// Motion for the KMP page. Runs only when <html> has .motion (set in Landing.astro unless the reader
// prefers reduced motion). Without it every element is already in its final state.
const root = document.documentElement;
(window as unknown as { __motion: boolean }).__motion = true;

if (root.classList.contains('motion')) {
  const clamp = (n: number) => Math.min(1, Math.max(0, n));

  // The run: code lines appear, a signal travels along the shared band, both apps fill at once.
  const stage = document.querySelector<HTMLElement>('.stage')!;
  document.querySelectorAll('.sample').forEach((s) =>
    s.querySelectorAll<HTMLElement>('.line').forEach((line, i) => line.style.setProperty('--n', String(i))),
  );
  const run = () => {
    stage.classList.remove('run');
    void stage.offsetWidth; // restart the CSS animations
    stage.classList.add('run');
  };
  document.querySelector('.run-button')?.addEventListener('click', run);
  document.querySelectorAll('input[name="mode"], input[name="tab"]').forEach((i) => i.addEventListener('change', run));
  // First run once the phones are far enough into view to be watched.
  const first = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      first.disconnect();
      setTimeout(run, 500);
    },
    { threshold: 0.3 },
  );
  first.observe(stage);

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
      const r = el.getBoundingClientRect();
      // "pin": progress while its sticky child is held. "enter": progress as it comes into view.
      const p = el.dataset.scrub === 'pin' ? clamp((h * 0.15 - r.top) / (r.height - h * 0.85)) : clamp((h - r.top) / (h * 0.7));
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

export {};
