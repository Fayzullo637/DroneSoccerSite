'use client';

import { usePathname } from 'next/navigation';
import Navigation from './Navigation';
import SponsorsBar from './SponsorsBar';
import Footer from './Footer';
import LanguageSwitcher from './LanguageSwitcher';

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideChrome = pathname?.startsWith('/auth') || pathname?.startsWith('/admin');

  return (
    <>
      {!hideChrome && <SponsorsBar />}
      {!hideChrome && <Navigation />}
      {pathname?.startsWith('/auth') && (
        <div className="absolute top-4 right-4 z-10"><LanguageSwitcher /></div>
      )}
      <main>{children}</main>
      {!hideChrome && <Footer />}
    </>
  );
}
