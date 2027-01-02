'use client';

import Link from 'next/link';
import HeroBackgroundSlider from './HeroBackgroundSlider';
import { useT } from '@/components/I18n';

// Массив фоновых изображений из папки /hero
const heroImages = [
  // Kamron stands on the right: on a phone the right part of the photo is shown
  { src: '/hero/hero-jeonju.jpg', position: '92% 0%' },
  { src: '/hero/hero-1.jpg' },
  { src: '/hero/hero-2.jpg' },
  { src: '/hero/hero-3.jpg' },
  { src: '/hero/hero-4.jpg' },
  { src: '/hero/hero-5.jpg' },
  { src: '/hero/hero-6.jpg' },
];

export default function HeroCarousel() {
  const t = useT();
  return (
    <section className="relative overflow-hidden h-screen flex items-center">
      {/* Фоновый слайдер с фотографиями */}
      <HeroBackgroundSlider images={heroImages} interval={10000} />

      {/* Контент поверх фона - выровнен слева */}
      <div className="relative h-full flex items-center z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl text-white">
            <h1 className="font-orbitron text-4xl sm:text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
              DRONE SOCCER
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 font-light leading-relaxed animate-fade-in-up animation-delay-200">
              {t("The drone soccer team of Uzbekistan. 1st place among the countries of the Shanghai Cooperation Organisation, Tashkent 2026.")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-400">
              <Link
                href="/apply"
                className="px-9 py-4 bg-[#D31116] border-2 border-[#D31116] text-white text-lg font-bold rounded-lg hover:bg-[#A90D11] hover:border-[#A90D11] transition-colors inline-block text-center"
              >
                {t("Join Our Team")}
              </Link>
              <Link
                href="/lessons"
                className="px-9 py-4 bg-white border-2 border-white text-[#081B45] text-lg font-bold rounded-lg hover:bg-blue-50 transition-colors inline-block text-center"
              >
                {t("Explore Courses")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
