'use client';

import { SessionProvider } from 'next-auth/react';
import { Dictionary, Locale } from '@/lib/i18n';
import { I18nProvider } from './I18n';
import { ToastProvider } from './Toast';

export default function Providers({ locale, dictionary, children }: {
  locale: Locale;
  dictionary: Dictionary;
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <I18nProvider locale={locale} dictionary={dictionary}>
        <ToastProvider>
          {children}
        </ToastProvider>
      </I18nProvider>
    </SessionProvider>
  );
}
