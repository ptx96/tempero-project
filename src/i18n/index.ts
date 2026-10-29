import { getRelativeLocaleUrl } from 'astro:i18n';
import { it, type Dictionary } from './it';

export const locales = ['it', 'en', 'fr', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'it';

export const localeNames: Record<Locale, string> = {
  it: 'Italiano',
  en: 'English',
  fr: 'Français',
  es: 'Español',
};

export const localeTags: Record<Locale, string> = {
  it: 'it-IT',
  en: 'en',
  fr: 'fr',
  es: 'es',
};

// A locale is published only once its dictionary has been written and reviewed.
const dictionaries: Partial<Record<Locale, Dictionary>> = { it };

export const publishedLocales = locales.filter((locale) => dictionaries[locale]);

export function isPublished(locale: string): locale is Locale {
  return publishedLocales.includes(locale as Locale);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? it;
}

export function localeUrl(locale: Locale, hash = ''): string {
  return getRelativeLocaleUrl(locale) + hash;
}
