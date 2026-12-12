import React, { createContext, useContext, useMemo, useState } from 'react';
import { en } from './en';
import { fr } from './fr';
import type { Locale, TranslationDictionary } from './types';

interface I18nContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationDictionary;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = window.localStorage.getItem('wemantche_locale');
    return saved === 'en' ? 'en' : 'fr';
  });

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem('wemantche_locale', next);
    document.documentElement.lang = next;
  };

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: locale === 'en' ? en : fr,
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
