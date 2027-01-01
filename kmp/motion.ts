// Interactions and motion for kmp.iqbalwork.com. No libraries, no scroll hijacking, no loops:
// things move when they first come into view or when someone presses something.
// Under reduced motion every state change below still happens, without the movement.

const root = document.documentElement;
const THEME_KEY = 'kmp-theme';

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const moves = () => !calm.matches && 'animate' in Element.prototype;

// The same motion tokens the stylesheet uses.
const tokens = getComputedStyle(root);
const token = (name: string) => tokens.getPropertyValue(name).trim();
const ms = (name: string) => {
  const v = token(name);
  return parseFloat(v) * (v.endsWith('ms') ? 1 : 1000);
};
const time = {
  stagger: ms('--duration-stagger'),
  micro: ms('--duration-micro'),
  quick: ms('--duration-quick'),
  fast: ms('--duration-fast'),
  slow: ms('--duration-slow'),
  verySlow: ms('--duration-very-slow'),
};
const ease = {
  out: token('--ease-smooth-out'),
  inOut: token('--ease-in-out'),
  bounce: token('--ease-bounce'),
};

// Sticky header border once scrolled past top.
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile popover menu closes after navigating to an anchor link.
const menu = document.querySelector<HTMLElement>('#menu');
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a') && 'hidePopover' in menu) {
    try { menu.hidePopover(); } catch {}
  }
});

// Light / Dark theme toggle, persisted in localStorage.
const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
const applyTheme = (theme: 'light' | 'dark', save = false) => {
  root.dataset.theme = theme;
  if (save) {
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
  }
  if (themeMeta) themeMeta.content = theme === 'dark' ? '#0f1117' : '#f8f9fc';
  if (themeBtn) {
    const isDark = theme === 'dark';
    themeBtn.setAttribute('aria-pressed', String(isDark));
    themeBtn.setAttribute('aria-label', (isDark ? themeBtn.dataset.labelLight : themeBtn.dataset.labelDark) ?? '');
  }
};
if (themeBtn) {
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  themeBtn.addEventListener('click', () => {
    const flip = () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    if (!moves() || !('startViewTransition' in document)) {
      flip();
      return;
    }
    // The new theme opens in a circle from the button.
    const b = themeBtn.getBoundingClientRect();
    const x = b.left + b.width / 2;
    const y = b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(flip).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: time.verySlow, easing: ease.inOut, pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {});
  });
}

// How much is shared. The radios and the stylesheet already switch everything; this adds the movement.
const share = document.querySelector<HTMLElement>('[data-share]');
const choices = [...document.querySelectorAll<HTMLInputElement>('input[name="mode"]')];
if (share) {
  const rows = [...share.querySelectorAll<HTMLElement>('.layer-row')];
  const rooms = [...share.querySelectorAll<HTMLElement>('.phone')]
    .map((p) => [...p.querySelectorAll<HTMLElement>('.rm')]);
  // Shared rows count from the bottom up: network, then data and rules, then the screens.
  const depth: Record<string, number> = { piece: 1, logic: 3, ui: 4 };
  const chosen = () => depth[choices.find((c) => c.checked)?.value ?? 'logic'];
  const sharedRows = (n: number) => rows.slice(rows.length - n);

  let running: Animation[] = [];
  const play = (el: Element, frames: Keyframe[] | PropertyIndexedKeyframes, opts: KeyframeAnimationOptions) => {
    const a = el.animate(frames, { easing: ease.out, fill: 'backwards', ...opts });
    running.push(a);
    return a;
  };
  const settle = () => {
    running.forEach((a) => a.cancel());
    running = [];
    share.querySelectorAll('.layer-ghost').forEach((g) => g.remove());
  };

  // The two copies slide into each other and become one shared block.
  const merge = (row: HTMLElement, delay: number) => {
    const box = row.querySelector<HTMLElement>('.layer-a');
    if (!box) return;
    (['is-left', 'is-right'] as const).forEach((side, i) => {
      const ghost = document.createElement('div');
      ghost.className = `layer-box layer-ghost ${side}`;
      ghost.setAttribute('aria-hidden', 'true');
      ghost.textContent = row.querySelector(i ? '.layer-b' : '.own-name')?.textContent ?? '';
      row.append(ghost);
      const to = `translateX(calc(${side === 'is-left' ? 1 : -1} * (50% + var(--sim-gap) / 2)))`;
      play(ghost, [
        { transform: 'none', opacity: 1, color: 'var(--layer-ink)' },
        { color: 'transparent', offset: 0.2 },
        { opacity: 1, offset: 0.4 },
        { transform: to, opacity: 0, color: 'transparent' },
      ], { duration: time.verySlow, delay, fill: 'both' }).onfinish = () => ghost.remove();
    });
    play(box, [
      { opacity: 0, color: 'transparent', clipPath: 'inset(0 25% round 18px)' },
      { opacity: 1, color: 'transparent', offset: 0.4 },
      { clipPath: 'inset(0 0% round 18px)' },
    ], { duration: time.verySlow, delay });
  };
  // And back: both copies come out of the middle.
  const split = (row: HTMLElement, delay: number) => {
    (['.layer-a', '.layer-b'] as const).forEach((sel, i) => {
      const box = row.querySelector(sel);
      if (box) {
        play(box, [
          { transform: `translateX(calc(${i === 0 ? 1 : -1} * (50% + var(--sim-gap) / 2)))`, opacity: 0.4 },
          { transform: 'none', opacity: 1 },
        ], { duration: time.fast, delay });
      }
    });
  };
  // A change reaches the phones: together when the logic is shared, one after the other when it is not.
  const deliver = (delay: number, together: boolean) => {
    rooms.forEach((list, phone) => {
      list.forEach((row, i) => {
        play(row, [
          {},
          { backgroundColor: '#dcd3ff', transform: 'scale(1.03)', offset: 0.35 },
          {},
        ], {
          duration: time.verySlow,
          easing: ease.inOut,
          delay: delay + i * time.micro + (together ? 0 : phone * (time.verySlow + 2 * time.micro)),
        });
      });
    });
  };
  let before = chosen();
  const change = () => {
    settle();
    const now = chosen();
    const was = sharedRows(before);
    const next = sharedRows(now);
    before = now;
    if (!moves()) return;
    const joined = next.filter((r) => !was.includes(r)).reverse();
    joined.forEach((r, i) => merge(r, i * time.micro));
    was.filter((r) => !next.includes(r)).forEach((r, i) => split(r, i * time.stagger));
    if (now < 4) deliver(joined.length ? time.slow + joined.length * time.micro : time.quick, now === 3);
  };
  choices.forEach((c) => c.addEventListener('change', change));

  // The first time the picture is on screen it shows how the layers became one.
  const diagram = share.querySelector('.layers');
  if (diagram && moves() && diagram.getBoundingClientRect().top > innerHeight) {
    const shared = sharedRows(before).reverse();
    shared.forEach((r, i) => merge(r, time.fast + i * time.micro));
    if (before < 4) deliver(time.fast + time.slow + shared.length * time.micro, before === 3);
    const intro = running;
    intro.forEach((a) => a.pause());
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      if (running === intro) intro.forEach((a) => a.play());
    }, { threshold: 0.6 });
    watch.observe(diagram);
  }
}

// Slides the selected pill from one tab to the next, then hands over to the real background.
const slidePill = (box: HTMLElement, from: HTMLElement | undefined, to: HTMLElement) => {
  box.querySelector('.pill-ghost')?.remove();
  box.classList.remove('is-sliding');
  if (!from || from === to || !moves()) return;
  const rect = (el: HTMLElement) => ({
    left: `${el.offsetLeft}px`,
    top: `${el.offsetTop}px`,
    width: `${el.offsetWidth}px`,
    height: `${el.offsetHeight}px`,
  });
  const pill = document.createElement('span');
  pill.className = 'pill-ghost';
  pill.setAttribute('aria-hidden', 'true');
  box.append(pill);
  box.classList.add('is-sliding');
  pill.animate([rect(from), rect(to)], { duration: time.fast, easing: ease.out, fill: 'both' }).onfinish = () => {
    if (!pill.isConnected) return;
    box.classList.remove('is-sliding');
    pill.remove();
  };
};

// Code tabs are radios and work without this; it adds the sliding pill and a smooth change of height.
const codeTabs = document.querySelector<HTMLElement>('.code-tabs');
const samples = document.querySelector<HTMLElement>('.samples');
let samplesHeight = samples?.offsetHeight ?? 0;
const resizeSamples = () => {
  if (!samples) return;
  samples.getAnimations().forEach((a) => a.cancel());
  const next = samples.offsetHeight;
  if (moves() && samplesHeight && next !== samplesHeight) {
    samples.animate(
      { height: [`${samplesHeight}px`, `${next}px`], overflow: ['clip', 'clip'] },
      { duration: time.fast, easing: ease.out },
    );
  }
  samplesHeight = next;
};
window.addEventListener('resize', () => { samplesHeight = samples?.offsetHeight ?? 0; }, { passive: true });
if (codeTabs) {
  const labelOf = (input: Element | null) => (input?.nextElementSibling as HTMLElement | null) ?? undefined;
  let current = labelOf(codeTabs.querySelector('input:checked'));
  codeTabs.addEventListener('change', (e) => {
    const next = labelOf(e.target as Element);
    if (next) slidePill(codeTabs, current, next);
    current = next;
    resizeSamples();
  });
}

choices.forEach((c) => c.addEventListener('change', resizeSamples));

// Share of code counts up to the number that is already in the page.
const countUp = (el: HTMLElement, delay: number) => {
  const end = Number(el.dataset.count);
  const from = performance.now() + delay;
  const length = 2 * time.verySlow;
  const tick = (now: number) => {
    const p = Math.min(Math.max((now - from) / length, 0), 1);
    el.textContent = `${Math.round(end * (1 - (1 - p) ** 4))}%`;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

// Copy email action with live feedback.
const copyBtn = document.querySelector<HTMLButtonElement>('[data-copy-email]');
const copyStatus = document.querySelector<HTMLElement>('[data-copy-status]');
if (copyBtn && copyStatus) {
  let timer = 0;
  const setLabel = (text: string) => {
    if (copyBtn.textContent === text) return;
    if (!moves()) {
      copyBtn.textContent = text;
      return;
    }
    // Old label leaves upwards, the new one comes in from below.
    const label = copyBtn.querySelector('span') ?? document.createElement('span');
    if (!label.isConnected) {
      label.textContent = copyBtn.textContent;
      copyBtn.replaceChildren(label);
    }
    label.style.display = 'inline-block';
    const shift = (y: string) => ({ opacity: 0, transform: `translateY(${y})`, filter: 'blur(var(--blur-small))' });
    const rest = { opacity: 1, transform: 'none', filter: 'none' };
    label.animate([rest, shift('calc(-1 * var(--distance-micro))')], { duration: time.quick, easing: ease.inOut })
      .onfinish = () => {
        label.textContent = text;
        label.animate([shift('var(--distance-micro)'), rest], { duration: time.quick, easing: ease.inOut });
      };
  };
  copyBtn.addEventListener('click', async () => {
    const addr = copyBtn.dataset.copyEmail ?? '';
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(addr);
      copyStatus.textContent = copyBtn.dataset.labelCopied ?? '';
      setLabel(copyBtn.dataset.labelCopied ?? '');
    } catch {
      copyStatus.textContent = copyBtn.dataset.labelFailed ?? '';
    }
    timer = window.setTimeout(() => {
      setLabel(copyBtn.dataset.labelDefault ?? '');
      copyStatus.textContent = '';
    }, 3000);
  });
}

// Arrivals. Only what is still below the screen is hidden, and only from here, so nothing can stay
// invisible when this script does not run.
if (moves() && 'IntersectionObserver' in window) {
  const rise = (distance: string, blur = '0px'): Keyframe[] => [
    { opacity: 0, transform: `translateY(${distance})`, filter: `blur(${blur})` },
    { opacity: 1, transform: 'none', filter: 'none' },
  ];
  const text = { frames: rise('var(--distance-medium)', 'var(--blur-medium)'), duration: time.verySlow, easing: ease.out };
  const card = { frames: rise('var(--distance-large)'), duration: time.verySlow, easing: ease.out };
  const row = { frames: rise('var(--distance-base)'), duration: time.slow, easing: ease.out };
  // Phones come up from behind the lower edge of their panel.
  const device = { frames: [{ transform: 'translateY(35%)' }, { transform: 'none' }] as Keyframe[], duration: 2 * time.verySlow, easing: ease.out };
  const arrivals = new Map<Element, typeof text>();
  const add = (selector: string, how: typeof text) =>
    document.querySelectorAll(selector).forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) arrivals.set(el, how);
    });
  add('.tx > .big, .tx > .lead, .wrap > .big, .wrap > .lead, .others, .closing-tx > .big, .closing-tx > .lead', text);
  add('.panel, .share, .editor, .closing', card);
  add('.opts label, .status li, .own li, .talk-row, .check, .closing-actions .btn', row);
  add('.device', device);

  const show = (el: Element, delay: number) => {
    const how = arrivals.get(el);
    if (!how) return;
    arrivals.delete(el);
    seen.unobserve(el);
    el.classList.remove('will-reveal');
    el.animate(how.frames, { duration: how.duration, easing: how.easing, delay, fill: 'backwards' });
    el.querySelectorAll<HTMLElement>('[data-count]').forEach((n) => countUp(n, delay));
  };
  const seen = new IntersectionObserver((entries) => {
    // Siblings that arrive together follow each other; the last one starts within 300ms.
    const order = new Map<Element | null, number>();
    entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
      const n = order.get(target.parentElement) ?? 0;
      order.set(target.parentElement, n + 1);
      show(target, Math.min(n * time.stagger, 280));
    });
  }, { rootMargin: '0px 0px -40px' });
  arrivals.forEach((_, el) => {
    el.classList.add('will-reveal');
    seen.observe(el);
  });
  const showAll = () => [...arrivals.keys()].forEach((el) => show(el, 0));
  window.addEventListener('beforeprint', showAll);
  calm.addEventListener('change', showAll);
}

export {};
