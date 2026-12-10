import type { LocaleCode } from '@/data/date';

export const DEFAULT_LOCALE: LocaleCode = 'am';
export const SUPPORTED_LOCALES: readonly LocaleCode[] = ['am', 'ru', 'en'] as const;

export function isValidLocale(value: unknown): value is LocaleCode {
  return value === 'am' || value === 'ru' || value === 'en';
}

/**
 * Resolves either a static value or a localized `{ am, ru, en }` record for the active language.
 */
export function getLocalizedField<T>(
  value: Record<LocaleCode, T> | T,
  locale: LocaleCode,
): T {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    const record = value as Partial<Record<LocaleCode, T>>;
    if (locale in record && record[locale] !== undefined) {
      return record[locale] as T;
    }
    if (DEFAULT_LOCALE in record && record[DEFAULT_LOCALE] !== undefined) {
      return record[DEFAULT_LOCALE] as T;
    }
  }
  return value as T;
}

/**
 * Resolves a dot-separated translation key (e.g. "hero.titleTop") from a JSON dictionary.
 */
export function getTranslationValue(
  dictionary: Record<string, unknown>,
  key: string,
): string {
  const segments = key.split('.');
  let current: unknown = dictionary;

  for (const segment of segments) {
    if (current !== null && typeof current === 'object' && segment in current) {
      current = (current as Record<string, unknown>)[segment];
    } else {
      return key;
    }
  }

  return typeof current === 'string' ? current : key;
}
