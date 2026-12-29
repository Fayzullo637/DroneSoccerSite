'use client';

import { createContext, ReactNode, useContext, useMemo } from 'react';
import { Dictionary, Locale, Translate, translator } from '@/lib/i18n';

const I18nContext = createContext<{ locale: Locale; t: Translate }>({ locale: 'en', t: translator({}) });

export const useT = () => useContext(I18nContext).t;
export const useLocale = () => useContext(I18nContext).locale;

export function I18nProvider({ locale, dictionary, children }: { locale: Locale; dictionary: Dictionary; children: ReactNode }) {
  const value = useMemo(() => ({ locale, t: translator(dictionary) }), [locale, dictionary]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
