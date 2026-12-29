'use client';

import type { CSSProperties } from 'react';
import { useT } from '@/components/I18n';

// Official files, in their own colours.
const partners = [
  { name: 'Robototexnika va muhandislik assotsiatsiyasi', logo: '/partners/robotics-association.webp', site: 'https://uzrobotics.org/', width: 307, height: 180, size: 'h-16' },
  { name: 'Turin Polytechnic University in Tashkent', logo: '/partners/turin-polytechnic.webp', site: 'https://turin.uz/', width: 636, height: 180, size: 'h-[3.25rem]' },
  { name: 'Yoshlar ishlari agentligi', logo: '/partners/youth-affairs-agency.webp', site: 'https://yoshlar.gov.uz/', width: 758, height: 180, size: 'h-[3.25rem]' },
];

const COPIES = 9; // one set is about 760px wide, so eight of them cover even a 5K screen while the first one leaves

/** The logos of the team's partners, moving above the menu. Every list after the first is a copy that makes the loop seamless. */
export default function SponsorsBar() {
  const t = useT();
  return (
    <section data-partners aria-label={t("Our partners")} className="partners h-20 bg-white border-b border-gray-200">
      <div className="partners-track h-full" style={{ '--copies': COPIES } as CSSProperties}>
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex h-full shrink-0 items-center">
            {partners.map((p) => (
              <li key={p.name} className="h-full shrink-0">
                <a
                  href={p.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={copy > 0 ? -1 : undefined}
                  className="flex h-full items-center px-7 sm:px-10 focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-[#2364EB]"
                >
                  <img src={p.logo} alt={p.name} width={p.width} height={p.height} className={`${p.size} w-auto max-w-none`} />
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
