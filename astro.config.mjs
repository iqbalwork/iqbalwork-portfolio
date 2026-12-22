// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // The public address. Set SITE_URL in Cloudflare Pages (Settings > Variables) once the domain is live;
  // until then a Cloudflare build falls back to its own pages.dev address.
  site: process.env.SITE_URL || process.env.CF_PAGES_URL || 'http://localhost:4321',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'id', locales: { id: 'id-ID', en: 'en-US' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
