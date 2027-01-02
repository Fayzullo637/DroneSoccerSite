import type { Metadata } from 'next';
import ClickVideo from '@/components/ClickVideo';
import { PageHero } from '@/components/PageBlocks';
import { getI18n, getT } from '@/lib/i18n-server';
import { getNews, inLanguage, linkKind, newsDate } from '@/lib/news';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: `${t("Team News")} | Drone Soccer` };
}

export default async function NewsPage() {
  const t = await getT();
  const { locale } = await getI18n();
  const news = await getNews();
  const years = [...new Set(news.map((item) => item.date.slice(0, 4)))];

  return (
    <div className="pt-20">
      <PageHero
        title={t("Team News")}
        text={t("All our news, from the latest to the first")}
        image="/photos/first-place.jpg"
        position="30% 40%"
      />

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {years.map((year) => (
            <div key={year}>
              <h2 className="font-orbitron text-4xl font-bold text-[#081B45] mb-8">{year}</h2>
              <div className="space-y-6">
                {news.filter((item) => item.date.startsWith(year)).map((item) => (
                  <article key={item.id} className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden md:flex">
                    {item.image && item.video ? (
                      <ClickVideo src={item.video} poster={item.image} title={inLanguage(item.title, locale)} className="w-full md:w-72 aspect-[9/16] flex-shrink-0" />
                    ) : item.image && (
                      <img src={item.image} alt={inLanguage(item.title, locale)} loading="lazy" className="w-full md:w-72 aspect-video md:aspect-auto object-cover flex-shrink-0" />
                    )}
                    <div className="p-6">
                      <p className="text-primary-blue font-semibold text-sm mb-2">{newsDate(item, locale)}</p>
                      <h3 className="font-orbitron text-xl font-bold mb-3 text-gray-800">{inLanguage(item.title, locale)}</h3>
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line">{inLanguage(item.text, locale)}</p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block mt-4 text-primary-blue font-semibold hover:underline"
                        >
                          {t(linkKind(item.link))} →
                        </a>
                      )}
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
