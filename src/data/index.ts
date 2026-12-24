import * as en from './en';
import * as id from './id';

export * from './shared';

export type Lang = 'id' | 'en';
export const defaultLang: Lang = 'en';

const content = { en, id } as const;
export type Content = typeof en;

export const getContent = (lang: Lang): Content => content[lang];

/** Page path for each language. English is the default and lives at the root. */
export const pathFor = (lang: Lang) => (lang === defaultLang ? '/' : `/${lang}/`);

/** A page's address in each language, for the language switch, canonical and hreflang links. */
export type PagePaths = Record<Lang, string>;
export const homePaths: PagePaths = { id: pathFor('id'), en: pathFor('en') };
export const projectPaths = (slug: string): PagePaths => ({ id: `/id/proyek/${slug}/`, en: `/work/${slug}/` });
