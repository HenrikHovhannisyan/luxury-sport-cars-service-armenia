'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { LocaleCode } from '@/data/date';
import amDict from '@/locales/am.json';
import ruDict from '@/locales/ru.json';
import enDict from '@/locales/en.json';
import {
  DEFAULT_LOCALE,
  getLocalizedField,
  getTranslationValue,
  isValidLocale,
} from '@/utils/localeText';

export type TranslationDictionary = typeof amDict;

const DICTIONARIES: Record<LocaleCode, TranslationDictionary> = {
  am: amDict,
  ru: ruDict,
  en: enDict,
};

export const LANGUAGE_STORAGE_KEY = 'ls_service_language';

interface LanguageContextValue {
  language: LocaleCode;
  setLanguage: (lang: LocaleCode) => void;
  dictionary: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LocaleCode>(DEFAULT_LOCALE);

  // Read-only restoration from localStorage on mount; never overwrites localStorage automatically.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (isValidLocale(saved)) {
        setLanguageState(saved);
        document.documentElement.lang = saved === 'am' ? 'hy' : saved;
      } else {
        document.documentElement.lang = 'hy';
      }
    } catch {
      document.documentElement.lang = 'hy';
    }
  }, []);

  // Persists in localStorage permanently and updates ONLY when user explicitly switches language.
  const setLanguage = useCallback((nextLanguage: LocaleCode) => {
    setLanguageState(nextLanguage);
    document.documentElement.lang = nextLanguage === 'am' ? 'hy' : nextLanguage;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      dictionary: DICTIONARIES[language],
    }),
    [language, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

export function useTranslation() {
  const { language, setLanguage, dictionary } = useLanguage();

  const t = useCallback(
    (key: string): string =>
      getTranslationValue(dictionary as unknown as Record<string, unknown>, key),
    [dictionary],
  );

  const l = useCallback(
    <T,>(field: Record<LocaleCode, T> | T): T => getLocalizedField(field, language),
    [language],
  );

  return { t, l, dictionary, language, setLanguage };
}
