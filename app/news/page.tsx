import type { Metadata } from 'next';
import { getT } from '@/lib/i18n-server';
import { getNews } from '@/lib/news';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: `${t("Team News")} | Drone Soccer` };
}

export default async function NewsPage() {
  const t = await getT();
  const news = getNews(t);
  const years = [...new Set(news.map((item) => item.year))];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] bg-gradient-to-r from-primary-blue to-primary-red flex items-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up">
            {t("Team News")}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl animate-fade-in-up animation-delay-200">
            {t("All our news, from the latest to the first")}
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {years.map((year) => (
            <div key={year}>
              <h2 className="font-orbitron text-4xl font-bold text-gradient mb-8">{year}</h2>
              <div className="space-y-6">
                {news.filter((item) => item.year === year).map((item) => (
                  <article key={item.link} className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden md:flex">
                    {item.image && (
                      <img src={item.image} alt={item.title} loading="lazy" className="w-full md:w-72 aspect-video md:aspect-auto object-cover flex-shrink-0" />
                    )}
                    <div className="p-6">
                      <p className="text-primary-blue font-semibold text-sm mb-2">{item.date}</p>
                      <h3 className="font-orbitron text-xl font-bold mb-3 text-gray-800">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.text}</p>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-4 text-primary-blue font-semibold hover:underline"
                      >
                        {item.linkLabel} →
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
