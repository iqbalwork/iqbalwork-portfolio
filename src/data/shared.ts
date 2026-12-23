/**
 * Values that are the same in every language.
 *
 * Content sources: the CV data from the old Compose site (LocalData.kt) and the owner's
 * answers on 2026-12-19. Do not add numbers, names, quotes or prices that are not in one of those sources.
 */

export const WHATSAPP_NUMBER = '6287822882668';
export const EMAIL = 'work.iqbalfauzi@gmail.com';

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
export const mailLink = (subject: string, body: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const siteBase = {
  // From `site` in astro.config.mjs (SITE_URL at build time), without the trailing slash.
  url: import.meta.env.SITE.replace(/\/$/, ''),
  name: 'Iqbal Fauzi',
  timezone: 'GMT+7',
  // TODO(owner): booking URL (Cal.com, Google Calendar appointment page, ...). Hidden while empty.
  bookingUrl: '',
  links: {
    linkedin: 'https://www.linkedin.com/in/ifauzii/',
    github: 'https://github.com/iqbalwork',
    // Owner removed the CV link on 2026-12-19. Add a URL here to show it again in About.
    cv: '',
  },
};

export type Image = { src: string; alt: string; width: number; height: number };

export type Service = {
  id: string;
  name: string;
  // What the closed tile says: a short name and one line. Everything else opens on click.
  tile: { name: string; line: string };
  summary: string;
  includes: string[];
  fit: string;
  proof: string;
  ask: string;
  cta: string;
};

// What a card in the work grid says: a short name, what kind of thing it is, and one or two sourced facts.
export type Cover = { name: string; category: string; facts: string[] };

export type CaseStudy = {
  id: string;
  // Last part of the project page address; the same in both languages.
  slug: string;
  cover: Cover;
  name: string;
  context: string;
  role: string;
  period: string;
  problem: string;
  work: string[];
  results: string[];
  stack: string[];
  link?: { href: string; label: string };
  // A browser demo of one problem from this project.
  demo?: { href: string; label: string };
  // Phone screenshots, WebP, front one first. Without them the card shows a drawing (CoverArt.astro).
  shots?: Image[];
  // Before/after module diagram, drawn on scroll. Labels only; the drawing lives in ModuleDiagram.astro.
  diagram?: ModuleDiagram;
};

// An app of his own: a card in the grid that opens the store page directly.
export type OwnApp = { id: string; cover: Cover; shots: Image[]; href: string };

export type ModuleDiagram = {
  label: string; // accessible summary of the whole figure
  before: string;
  after: string;
  app: string;
  features: [string, string, string];
  more: string;
};

export type Option = { id: string; label: string; product: number; ai: number; tag?: string };
export type Question = { id: string; text: string; options: Option[] };

// Names for the scrolling strip under the results band. Same in both languages.
export const marqueeItems = [
  'Bobobox', 'Quran Belajar Indonesia', 'PSC 119', 'CoPrompt', 'Talangraga Umroh',
  'Kotlin', 'Kotlin Multiplatform', 'Jetpack Compose', 'Claude Code', 'MQTT', 'Firebase',
];
