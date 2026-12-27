// @ts-check
// The Kotlin Multiplatform landing page (kmp.iqbalwork.com): a second static site in this repo.
// Its pages live in kmp/, and it reads shared facts from src/data so both sites stay in step.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.KMP_SITE_URL || 'https://kmp.iqbalwork.com',
  srcDir: './kmp',
  publicDir: './kmp/public',
  outDir: './dist-kmp',
});
