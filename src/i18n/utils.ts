import type { Lang } from './translations';

export const DEFAULT_LANG: Lang = 'es';
export const LANGS: Lang[] = ['es', 'en'];

export function detectLang(pathname: string): Lang {
  if (pathname.startsWith('/en')) return 'en';
  return 'es';
}

export function localizePath(path: string, lang: Lang): string {
  const clean = path.replace(/^\/(en|es)(\/|$)/, '/');
  if (lang === DEFAULT_LANG) return clean === '' ? '/' : clean;
  return `/${lang}${clean === '/' ? '' : clean}`;
}

export function altLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}
