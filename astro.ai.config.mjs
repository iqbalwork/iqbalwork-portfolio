// @ts-check
// The AI landing page (ai.iqbalwork.com): a third static site in this repo.
// Its pages live in ai/, and it reads shared facts from src/data so the sites stay in step.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.AI_SITE_URL || 'https://ai.iqbalwork.com',
  srcDir: './ai',
  publicDir: './ai/public',
  outDir: './dist-ai',
});
