// Renders the KMP share images, kmp/public/og.png (English) and og-id.png (Indonesian), 1200x630.
// It takes the headline, phones and labels from the built page, so they always match it.
//
//   npm run build:kmp && npm run preview:kmp
//   PUPPETEER=/path/to/node_modules/puppeteer-core node scripts/make-og-kmp.mjs
//   npm run build:kmp      (copies the new images into dist-kmp/)
//
// puppeteer-core is not a dependency of this repo. CHROME sets the browser, KMP_URL the page address.
import { createRequire } from 'node:module';

if (!process.env.PUPPETEER) throw new Error('Set PUPPETEER to a puppeteer-core folder.');
const loaded = createRequire(import.meta.url)(process.env.PUPPETEER);
const puppeteer = loaded.default ?? loaded;
const base = process.env.KMP_URL ?? 'http://localhost:4330';

const css = `
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  .og { position: relative; width: 1200px; height: 630px; background: var(--surface); color: var(--ink); }
  .og .brand { position: absolute; left: 64px; top: 52px; gap: 14px; font-size: 28px; }
  .og .brand-dot { width: 46px; height: 46px; border-radius: 13px; font-size: 19px; }
  .og .hero-title { position: absolute; left: 64px; top: 50%; translate: 0 -50%; width: 572px; max-width: none; margin: 0; font-size: 60px; text-align: left; }
  .og .site { position: absolute; left: 64px; bottom: 50px; font-size: 26px; font-weight: 600; color: var(--ink-soft); }
  .og .apps { position: absolute; right: 56px; bottom: 50px; width: 484px; }
  .og .duo { gap: 24px; height: 372px; padding-inline: 10px; overflow: hidden; }
  .og .phone { width: 100%; }
  .og .core { padding: 32px 24px; border-radius: 22px; background: var(--primary); color: var(--on-primary);
    font-size: 32px; font-weight: 800; line-height: 1.2; letter-spacing: -0.02em; text-align: center; }
`;

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? '/usr/bin/google-chrome-stable',
  headless: true,
  protocolTimeout: 20_000,
});
try {
  // One at a time: Chrome does not draw a background tab, so a second page would wait forever.
  for (const [path, file] of [['/', 'og.png'], ['/id/', 'og-id.png']]) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630 });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.goto(base + path, { waitUntil: 'load' });
    await page.addStyleTag({ content: css });
    await page.evaluate(async () => {
      const copy = (selector) => document.querySelector(selector).cloneNode(true);
      const make = (className, text = '') => Object.assign(document.createElement('div'), { className, textContent: text });
      const og = make('og');
      const apps = make('apps');
      const phones = copy('.duo');
      apps.append(phones, make('core', document.querySelector('[data-core]').dataset.core));
      og.append(copy('.brand'), copy('.hero-title'), make('site', new URL(document.querySelector('link[rel=canonical]').href).host), apps);
      document.body.replaceChildren(og);
      await document.fonts.ready;
      await Promise.all([...document.images].map((img) => img.decode()));
    });
    await page.screenshot({ path: `kmp/public/${file}` });
    console.log(`kmp/public/${file}`);
    await page.close();
  }
} finally {
  await browser.close();
}
