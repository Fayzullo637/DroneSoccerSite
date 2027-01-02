import Link from 'next/link';
import ClickVideo from '@/components/ClickVideo';
import HeroCarousel from '@/components/HeroCarousel';
import OurProjects from '@/components/OurProjects';
import TeamPath from '@/components/TeamPath';
import { getI18n, getT } from '@/lib/i18n-server';
import { getNews, inLanguage, linkKind, newsDate } from '@/lib/news';
import Faq from '@/components/Faq';
import { CallToAction } from '@/components/PageBlocks';

export default async function Home() {
  const t = await getT();
  const { locale } = await getI18n();
  const news = (await getNews()).filter((item) => item.onHome);
  const videoNews = news.find((item) => item.video && item.image);
  const paths = [
    {
      title: t("Learn"), image: '/photos/jeonju-build.jpg', position: '60% 40%',
      text: t("Master drone piloting with our comprehensive training programs for all skill levels, from beginners to professionals."),
      href: '/lessons', link: t("Explore Courses"),
      cut: 'lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]',
    },
    {
      title: t("Compete"), image: '/photos/match.jpg', position: '70% 30%',
      text: t("Participate in local and international drone soccer competitions and championships across multiple classes."),
      href: '/competitions', link: t("View Competitions"),
      cut: 'lg:[clip-path:polygon(12%_0,100%_0,88%_100%,0_100%)]',
    },
    {
      title: t("Connect"), image: '/photos/jeonju-kamron-flag.jpg', position: '50% 12%',
      text: t("Join a vibrant community of passionate drone pilots and enthusiasts from around the world."),
      href: '/about-team', link: t("Meet the Team"),
      cut: 'lg:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Carousel Section */}
      <HeroCarousel />

      {/* What you can do with us */}
      <section className="bg-[#081B45] lg:flex overflow-hidden">
        {paths.map((path, i) => (
          <Link
            key={path.href}
            href={path.href}
            className={`group relative block h-[23rem] lg:h-[36rem] lg:flex-1 overflow-hidden focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white ${path.cut} ${i ? 'lg:-ml-[4.5%]' : ''}`}
          >
            <img src={path.image} alt="" loading="lazy" style={{ objectPosition: path.position }} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081B45] via-[#081B45]/70 via-45% to-transparent" />
            <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 pb-8 lg:pb-12 lg:pl-[16%] lg:pr-[14%] text-white">
              <h2 className="font-orbitron text-3xl lg:text-4xl font-bold mb-3">{path.title}</h2>
              <p className="text-blue-50 leading-relaxed mb-4">{path.text}</p>
              <span className="font-bold text-lg underline underline-offset-4 decoration-2 decoration-[#E30F13] group-hover:decoration-white">{path.link}</span>
            </div>
          </Link>
        ))}
      </section>

      <OurProjects />

      <TeamPath />

      {/* News Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading">{t("Team News")}</h2>
            <p className="section-subheading">{t("Where you could see drone soccer in 2026")}</p>
          </div>

          {videoNews?.video && videoNews.image && (
            <article className="mb-6 bg-[#081B45] text-white rounded-2xl overflow-hidden md:flex md:items-center">
              <ClickVideo
                src={videoNews.video}
                poster={videoNews.image}
                title={inLanguage(videoNews.title, locale)}
                className="w-full md:w-80 aspect-[9/16] flex-shrink-0"
              />
              <div className="p-6 sm:p-10 lg:p-16">
                <p className="text-blue-200 font-semibold mb-3">{newsDate(videoNews, locale)}</p>
                <h3 className="font-orbitron text-2xl sm:text-3xl lg:text-4xl font-bold mb-5 text-balance">{inLanguage(videoNews.title, locale)}</h3>
                <p className="text-lg text-blue-50 leading-relaxed max-w-2xl">{inLanguage(videoNews.text, locale)}</p>
                <Link href="/about-team" className="inline-block mt-6 font-bold text-lg underline underline-offset-4 decoration-2 decoration-[#E30F13] hover:decoration-white">
                  {t("Meet the Team")}
                </Link>
              </div>
            </article>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.filter((item) => item !== videoNews).map((item) => (
              <div key={item.id} className="bg-gray-50 rounded-2xl border border-gray-100 flex flex-col overflow-hidden">
                {item.image && (
                  <img src={item.image} alt={inLanguage(item.title, locale)} loading="lazy" className="w-full aspect-[4/3] object-cover" />
                )}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-primary-blue font-semibold text-sm mb-2">{newsDate(item, locale)}</p>
                  <h3 className="font-orbitron text-xl font-bold mb-3 text-gray-800">{inLanguage(item.title, locale)}</h3>
                  <p className="text-gray-600 leading-relaxed flex-1">{inLanguage(item.text, locale)}</p>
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
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/news" className="btn-primary">
              {t("All news")}
            </Link>
          </div>
        </div>
      </section>

      <Faq />

      <CallToAction
        title={t("Ready to Take Flight?")}
        text={t("Join our team and become part of the drone soccer revolution")}
        href="/apply"
        button={t("Apply Now")}
      />
    </div>
  );
}
