import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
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
  };

  const t = locale === 'en' ? en : fr;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.seo.description);
    }
  }, [locale, t]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t,
    }),
    [locale, t],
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
