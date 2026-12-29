import Link from 'next/link';
import type { ReactNode } from 'react';

/** Shared blocks of the public pages. The tapered line is the speed line of the logo. */
export function SpeedLine({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`h-2.5 [clip-path:polygon(0_55%,100%_0,99%_100%)] ${className}`} />;
}

/** Top of a page: the title on navy, a real photo cut at the logo's angle. */
export function PageHero({ title, text, image, position = 'center', children }: {
  title: string; text: string; image: string; position?: string; children?: ReactNode;
}) {
  return (
    <section className="bg-[#081B45] text-white overflow-hidden lg:grid lg:grid-cols-[55fr_45fr]">
      <div className="px-4 sm:px-6 lg:pl-8 lg:pr-10 py-12 lg:py-20 lg:min-h-[27rem] lg:w-full lg:max-w-[calc(40rem+9.09%)] lg:justify-self-end flex flex-col justify-center">
        <h1 className="font-orbitron text-4xl md:text-5xl xl:text-6xl font-bold leading-tight break-words">{title}</h1>
        <SpeedLine className="w-56 bg-[#E30F13] mt-5 mb-6" />
        <p className="text-xl md:text-2xl text-blue-100 max-w-xl">{text}</p>
        {children}
      </div>
      <div className="relative h-64 sm:h-96 lg:h-auto">
        <img
          src={image}
          alt=""
          style={{ objectPosition: position }}
          className="absolute inset-0 w-full h-full object-cover lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]"
        />
      </div>
    </section>
  );
}

/** A photo beside a text. */
export function PhotoSplit({ title, image, position = 'center', children }: {
  title: string; image: string; position?: string; children: ReactNode;
}) {
  return (
    <section className="bg-[#081B45] text-white overflow-hidden lg:grid lg:grid-cols-2">
      <div className="relative h-72 sm:h-[26rem] lg:h-auto">
        <img
          src={image}
          alt=""
          loading="lazy"
          style={{ objectPosition: position }}
          className="absolute inset-0 w-full h-full object-cover lg:[clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]"
        />
      </div>
      <div className="px-4 sm:px-6 lg:pl-12 lg:pr-8 py-14 lg:py-24 lg:max-w-[40rem]">
        <h2 className="font-orbitron text-4xl md:text-5xl font-bold">{title}</h2>
        <SpeedLine className="w-40 bg-[#E30F13] mt-5 mb-7" />
        {children}
      </div>
    </section>
  );
}

/** The last block of a page: one clear invitation. */
export function CallToAction({ title, text, href, button, more }: {
  title: string; text: string; href: string; button: string; more?: { href: string; label: string };
}) {
  return (
    <section className="relative bg-[#C40D12] text-white overflow-hidden">
      <div aria-hidden className="absolute inset-y-0 right-0 w-[45%] hidden lg:flex flex-col justify-center gap-10 items-end opacity-[0.14]">
        <SpeedLine className="w-[70%] h-8! bg-white" />
        <SpeedLine className="w-full h-10! bg-white" />
        <SpeedLine className="w-[55%] h-7! bg-white" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 lg:flex items-center justify-between gap-12">
        <div className="max-w-3xl">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">{title}</h2>
          <p className="text-xl text-white">{text}</p>
        </div>
        <div className="flex flex-col sm:flex-row lg:flex-col gap-4 mt-8 lg:mt-0 flex-shrink-0">
          <Link href={href} className="px-10 py-5 bg-white text-[#081B45] text-lg text-center font-bold rounded-lg hover:bg-blue-50 transition-colors">
            {button}
          </Link>
          {more && (
            <Link href={more.href} className="px-10 py-4 border-2 border-white text-center font-bold rounded-lg hover:bg-white hover:text-[#081B45] transition-colors">
              {more.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/** Left-aligned heading of a section. */
export function SectionHead({ title, text }: { title: string; text?: string }) {
  return (
    <div className="max-w-3xl mb-12 lg:mb-14">
      <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-900">{title}</h2>
      {text && <p className="text-xl text-gray-600 mt-5">{text}</p>}
    </div>
  );
}
