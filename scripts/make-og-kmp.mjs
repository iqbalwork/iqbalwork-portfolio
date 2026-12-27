// Source of the KMP share images, kmp/public/og.png (English) and og-id.png (Indonesian).
// Run from the repo root: node scripts/make-og-kmp.mjs <folder>
// It writes og.html and og-id.html there; screenshot each at exactly 1200x630 with a headless browser.
// Keep the headlines in step with hero.title in kmp/content.ts.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
if (!out) throw new Error('Give an output folder.');
mkdirSync(out, { recursive: true });
const font = readFileSync('node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2').toString('base64');

const phone = (x, name, kit) => `
  <div class="phone" style="left:${x}px">
    <b>${name}</b><small>${kit}</small>
    <i style="width:100%"></i><i style="width:100%"></i><i style="width:70%"></i>
  </div>`;

const page = (lang, title, core) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
@font-face { font-family: S; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 400 900; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #fff; color: #101522; font-family: S, sans-serif; }
header { position: absolute; left: 64px; right: 64px; top: 46px; display: flex; justify-content: space-between; font-size: 28px; font-weight: 800; }
header span + span { font-weight: 600; color: #48526a; }
h1 { position: absolute; left: 64px; top: 130px; width: 700px; font-size: 68px; line-height: 1.04; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance; }
.band { position: absolute; left: 0; right: 0; bottom: 0; height: 178px; background: #ff5a1f; }
.core { position: absolute; left: 64px; bottom: 58px; font-size: 40px; font-weight: 800; }
.phone { position: absolute; top: 140px; width: 172px; height: 434px; border: 8px solid #101522; border-radius: 34px; background: #fff; padding: 24px 16px; overflow: hidden; }
.phone b { display: block; font-size: 28px; line-height: 1.1; }
.phone small { display: block; font-size: 17px; font-weight: 600; line-height: 1.2; height: 58px; }
.phone i { display: block; height: 40px; border-radius: 10px; background: #e6e9f1; margin-bottom: 10px; }
.phone::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 122px; background: #ff5a1f; border-top: 4px solid #101522; }
</style><body>
<header><span>KMP ${lang === 'id' ? 'oleh' : 'by'} Iqbal Fauzi</span><span>kmp.iqbalwork.com</span></header>
<h1>${title}</h1>
<div class="band"></div>
<p class="core">${core}</p>
${phone(784, 'Android', 'Jetpack Compose')}${phone(964, 'iOS', 'SwiftUI')}
</body></html>`;

writeFileSync(join(out, 'og.html'), page('en', 'Write your app logic once. Keep each app native.', 'Shared Kotlin underneath'));
writeFileSync(join(out, 'og-id.html'), page('id', 'Logika aplikasi ditulis sekali. Aplikasinya tetap native.', 'Kotlin bersama di bawahnya'));
