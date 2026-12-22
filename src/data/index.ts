import * as en from './en';
import * as id from './id';

export * from './shared';

export type Lang = 'id' | 'en';
export const defaultLang: Lang = 'id';

const content = { en, id } as const;
export type Content = typeof en;

export const getContent = (lang: Lang): Content => content[lang];

/** Page path for each language. Indonesian is the default and lives at the root. */
export const pathFor = (lang: Lang) => (lang === 'id' ? '/' : '/en/');
