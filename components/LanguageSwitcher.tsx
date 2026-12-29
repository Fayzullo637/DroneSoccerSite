'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { LOCALES } from '@/lib/i18n';
import { useLocale } from './I18n';

const names = { en: 'English', uz: 'O‘zbekcha', ru: 'Русский' };

/** Plain links: middleware.ts remembers the language and returns to the same page. */
export default function LanguageSwitcher() {
  const current = useLocale();
  const pathname = usePathname() ?? '/';
  const query = useSearchParams()?.toString();

  return (
    <div className="flex items-center rounded-lg bg-gray-100 p-1">
      {LOCALES.map((locale) => (
        <a
          key={locale}
          href={`/${locale}${pathname === '/' ? '' : pathname}${query ? `?${query}` : ''}`}
          lang={locale}
          hrefLang={locale}
          aria-label={names[locale]}
          aria-current={locale === current ? 'true' : undefined}
          className={`px-2 py-1 text-xs font-bold uppercase rounded-md transition-colors ${
            locale === current ? 'bg-white text-primary-blue shadow-sm' : 'text-gray-600 hover:text-primary-blue'
          }`}
        >
          {locale}
        </a>
      ))}
    </div>
  );
}
