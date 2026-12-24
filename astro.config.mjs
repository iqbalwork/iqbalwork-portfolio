// @ts-check
import { rename, rmdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Cloudflare answers a missing address with the nearest 404.html, so Indonesian addresses need id/404.html.
// Astro only writes that file name for the 404 page at the root; the Indonesian one lands in id/404/index.html.
/** @type {import('astro').AstroIntegration} */
const indonesian404 = {
  name: 'indonesian-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('id/404/index.html', dir), new URL('id/404.html', dir));
      await rmdir(new URL('id/404/', dir));
    },
  },
};

export default defineConfig({
  // The public address. Set SITE_URL as a build variable in Cloudflare (Settings > Build);
  // without it, canonical and share links point to localhost.
  site: process.env.SITE_URL || 'http://localhost:4321',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', id: 'id-ID' } },
    }),
    indonesian404,
  ],
  vite: { plugins: [tailwindcss()] },
});
