export const locales = ['it', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'it';

/** A text in every language; `en` falls back to `it` until it is translated. */
export type Localized = { it: string; en?: string };

/** Pick the text for a locale. Plain strings are language-neutral (names, titles, times). */
export function t(value: Localized | string, locale: Locale): string {
  if (typeof value === 'string') return value;
  return value[locale] ?? value.it;
}

/** Root path of each locale's home page. */
export function homePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}

/** Short month + year, e.g. "dic 2025" / "Dec 2025". Input: "YYYY-MM" or "YYYY-MM-DD". */
export function formatMonth(isoDate: string, locale: Locale): string {
  const [year, month] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(date)
    .replace('.', '');
}
