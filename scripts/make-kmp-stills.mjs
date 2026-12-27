// Renders the stills of the KMP page from the real 3D scene, and the share images from scene 1.
// Run from the repo root, with a KMP dev or preview server up and puppeteer-core installed anywhere:
//   npm run dev:kmp
//   PUPPETEER=/path/to/node_modules/puppeteer-core node scripts/make-kmp-stills.mjs
// BASE (default http://localhost:4330) and BROWSER (a Chromium-based browser) can be set too.
// Writes kmp/public/img/scene/*.webp, kmp/scene/stills.json, kmp/public/og.png and og-id.png.
// Rebuild after running it, and keep the headlines below in step with hero.title in kmp/content.ts.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER ? resolve(process.env.PUPPETEER) : 'puppeteer-core');
const base = process.env.BASE || 'http://localhost:4330';
const out = 'kmp/public/img/scene';
mkdirSync(out, { recursive: true });

// A throwaway profile, so no one's browser data is touched.
const profile = mkdtempSync(join(tmpdir(), 'kmp-stills-'));
const browser = await puppeteer.launch({
  executablePath: process.env.BROWSER || '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  headless: true,
  userDataDir: profile,
});

// name, progress (0 to 5), switch
const shots = [
  ['1', 0, 0],
  ['2', 1, 0],
  ['3', 2, 0],
  ['4', 3, 0],
  ['5', 4, 0],
  ['6-logic', 5, 0],
  ['6-ui', 5, 1],
];
const HEIGHT = 720;
const sizes = {};
const hero = {};

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  for (const [lang, path] of [['en', '/'], ['id', '/id/']]) {
    await page.goto(base + path, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => document.querySelector('canvas').stage);
    for (const [name, p, mode] of shots) {
      const shot = await page.evaluate(
        (p, mode, height) => {
          const canvas = document.querySelector('canvas');
          // Read in the same task as the render, before the browser clears the drawing buffer.
          const width = canvas.stage.still(p, mode, height);
          // Ground and shadows run past the crop: fade the sides and the foot so the still has no cut edge.
          const copy = Object.assign(document.createElement('canvas'), { width: canvas.width, height: canvas.height });
          const c = copy.getContext('2d');
          c.drawImage(canvas, 0, 0);
          c.globalCompositeOperation = 'destination-out';
          const edge = canvas.height * 0.05;
          for (const [x0, y0, x1, y1] of [[0, 0, edge, 0], [copy.width, 0, copy.width - edge, 0], [0, copy.height, 0, copy.height - edge]]) {
            const g = c.createLinearGradient(x0, y0, x1, y1);
            g.addColorStop(0, '#000');
            g.addColorStop(1, '#0000');
            c.fillStyle = g;
            c.fillRect(0, 0, copy.width, copy.height);
          }
          return { width, webp: copy.toDataURL('image/webp', 0.85), png: copy.toDataURL('image/png') };
        },
        p,
        mode,
        HEIGHT,
      );
      const file = join(out, `${lang}-${name}.webp`);
      writeFileSync(file, Buffer.from(shot.webp.split(',')[1], 'base64'));
      // Both languages share a size: the framing does not depend on the words.
      sizes[name] = [shot.width, HEIGHT];
      if (name === '1') hero[lang] = shot.png;
      console.log(file, `${shot.width}x${HEIGHT}`, `${(statSync(file).size / 1024).toFixed(1)} KB`);
    }
  }
  writeFileSync('kmp/scene/stills.json', JSON.stringify(sizes) + '\n');

  const font = readFileSync('node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2').toString('base64');
  const titles = {
    en: 'Write your app logic once. Keep each app native.',
    id: 'Logika aplikasi ditulis sekali. Aplikasinya tetap native.',
  };
  await page.setViewport({ width: 1200, height: 630 });
  for (const lang of ['en', 'id']) {
    await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
@font-face { font-family: S; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 400 900; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #0a0c12; color: #f4f6fb; font-family: S, sans-serif; }
p { position: absolute; left: 64px; font-weight: 800; font-size: 28px; }
h1 { position: absolute; left: 64px; top: 50%; translate: 0 -50%; width: 580px; font-size: 66px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance; }
img { position: absolute; right: 40px; top: 24px; height: 582px; }
</style><body>
<p style="top:46px">KMP ${lang === 'id' ? 'oleh' : 'by'} Iqbal Fauzi</p>
<h1>${titles[lang]}</h1>
<p style="bottom:46px; font-weight:600; color:#aab4c7">kmp.iqbalwork.com</p>
<img src="${hero[lang]}" alt="">
</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: lang === 'en' ? 'kmp/public/og.png' : 'kmp/public/og-id.png' });
  }
} finally {
  await browser.close();
  rmSync(profile, { recursive: true, force: true });
}
