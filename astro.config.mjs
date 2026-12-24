// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // The public address. Set SITE_URL as a build variable in Cloudflare (Settings > Build);
  // without it, canonical and share links point to localhost.
  site: process.env.SITE_URL || 'http://localhost:4321',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'id', locales: { id: 'id-ID', en: 'en-US' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
