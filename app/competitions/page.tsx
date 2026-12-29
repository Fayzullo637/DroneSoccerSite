import Link from 'next/link';
import { getT } from '@/lib/i18n-server';

export default async function Competitions() {
  const t = await getT();
  const results = [
    {
      place: t("1st place"),
      event: t("Drone soccer competition of the Shanghai Cooperation Organisation member states"),
      details: t("Tashkent, 30 April 2026"),
    },
    {
      place: 'TOP-8',
      event: t("FIDA World Cup, Class 40"),
      details: t("Jeonju, South Korea, 25–28 September 2025. Quarter-final among 14 national teams"),
    },
    {
      place: t("Round of 16"),
      event: t("FAI World Drone Soccer Championship, Class 20"),
      details: t("Shanghai, China, 15–18 November 2025. 28 teams took part"),
    },
    {
      place: t("Round of 16"),
      event: t("FIDA World Cup, Class 20"),
      details: t("Jeonju, South Korea, 25–28 September 2025"),
    },
    {
      place: t("Group stage"),
      event: t("FAI World Drone Soccer Championship, Class 40"),
      details: t("Shanghai, China, 15–18 November 2025. 18 teams took part"),
    },
  ];

  const events = [
    {
      month: t("February"), days: '20–21', gradient: 'from-primary-blue to-blue-700',
      name: 'Liberty Drone Fest',
      details: t("A FIDA USA event"),
      place: t("Jersey City, USA"),
      link: 'https://fidausa.com/events-registrations/',
    },
    {
      month: t("June"), days: '26–27', gradient: 'from-primary-red to-red-700',
      name: 'World Robot Caspian Cup',
      details: t("Drone soccer for players aged 12–16"),
      place: t("Baku, Azerbaijan"),
      link: 'https://wrc.az/categories/drone-football/',
    },
    {
      month: t("July"), days: '2027', gradient: 'from-purple-600 to-purple-800',
      name: t("FAI World Drone Soccer Championship"),
      details: t("At most two teams from each country in each class"),
      place: t("New York State, USA"),
      link: 'https://www.2027wdsc.org/',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] bg-gradient-to-r from-primary-blue to-primary-red flex items-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up">
            {t("Competitions")}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl animate-fade-in-up animation-delay-200">
            {t("Compete at the highest level in drone soccer and racing events worldwide")}
          </p>
        </div>
      </section>

      {/* Class 40 Section */}
      <section id="class40" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div>
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-blue to-blue-700 text-white rounded-full text-sm font-bold mb-4">
                {t("COMPETITIVE CLASS")}
              </div>
              <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                {t("Drone Soccer Class 40")}
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                {t("The premier competitive class featuring 40cm spherical drones in intense 5v5 team matches. Experience the full power and strategic depth of professional drone soccer.")}
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-primary-blue mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800">{t("Drone Specifications")}</h4>
                    <p className="text-gray-600">{t("40 cm protective sphere, up to 1.2 kg (FAI) or 1.1 kg (FIDA)")}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-primary-blue mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800">{t("Team Format")}</h4>
                    <p className="text-gray-600">{t("5 pilots per team, 3 sets of 3 minutes")}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-primary-blue mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800">{t("Competition Level")}</h4>
                    <p className="text-gray-600">{t("FAI World Drone Soccer Championship and FIDA World Cup")}</p>
                  </div>
                </div>
              </div>

              <Link
                href="/apply"
                className="inline-block px-8 py-4 bg-gradient-to-r from-primary-blue to-blue-700 text-white font-bold rounded-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                {t("Register for Class 40")}
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary-blue to-blue-900 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-center text-white p-8">
                  <div className="w-48 h-48 border-8 border-white/30 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <span className="font-orbitron text-6xl font-bold">40</span>
                  </div>
                  <p className="font-orbitron text-xl font-bold">{t("CLASS 40")}</p>
                  <p className="text-sm mt-2 opacity-80">{t("Professional Competition Class")}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Class 20 Section */}
      <section id="class20" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div className="order-2 lg:order-1 relative">
              <div className="aspect-square bg-gradient-to-br from-primary-red to-red-900 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-center text-white p-8">
                  <div className="w-48 h-48 border-8 border-white/30 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <span className="font-orbitron text-6xl font-bold">20</span>
                  </div>
                  <p className="font-orbitron text-xl font-bold">{t("CLASS 20")}</p>
                  <p className="text-sm mt-2 opacity-80">{t("Light and Agile Class")}</p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-red to-red-700 text-white rounded-full text-sm font-bold mb-4">
                {t("LIGHT CLASS")}
              </div>
              <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                {t("Drone Soccer Class 20")}
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                {t("The light 20 cm class for fast indoor matches. The FAI holds a separate world championship in it.")}
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-primary-red mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800">{t("Drone Specifications")}</h4>
                    <p className="text-gray-600">{t("20 cm protective sphere, up to 300 g (FAI) or 110 g (FIDA)")}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-primary-red mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800">{t("Team Format")}</h4>
                    <p className="text-gray-600">{t("3 pilots per team at the FAI World Championship, 5 under FIDA rules; sets of 3 minutes")}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-primary-red mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800">{t("Competition Level")}</h4>
                    <p className="text-gray-600">{t("FAI World Drone Soccer Championship and FIDA World Cup")}</p>
                  </div>
                </div>
              </div>

              <Link
                href="/apply"
                className="inline-block px-8 py-4 bg-gradient-to-r from-primary-red to-red-700 text-white font-bold rounded-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                {t("Register for Class 20")}
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Drone Racing Section */}
      <section id="racing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div>
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-full text-sm font-bold mb-4">
                {t("SPEED COMPETITION")}
              </div>
              <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                {t("Drone Racing")}
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                {t("Pure speed and precision piloting. Navigate complex 3D courses at breakneck speeds in first-person view (FPV) competitions that push the limits of both pilot and machine.")}
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800">{t("Race Format")}</h4>
                    <p className="text-gray-600">{t("Individual time trials and head-to-head racing")}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800">{t("Track Types")}</h4>
                    <p className="text-gray-600">{t("Indoor technical courses and outdoor speed circuits")}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800">{t("Competition Level")}</h4>
                    <p className="text-gray-600">{t("FAI competitions in class F9U")}</p>
                  </div>
                </div>
              </div>

              <Link
                href="/apply"
                className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-bold rounded-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                {t("Register for Racing")}
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-purple-600 to-purple-900 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-center text-white p-8">
                  <svg className="w-32 h-32 mx-auto mb-6 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                  <p className="font-orbitron text-2xl font-bold">{t("DRONE RACING")}</p>
                  <p className="text-sm mt-2 opacity-80">{t("FPV Speed Competition")}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Results */}
      <section id="results" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">{t("Our Results")}</h2>
            <p className="section-subheading">{t("How the team of Uzbekistan has played so far")}</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg divide-y divide-gray-100">
            {results.map((r) => (
              <div key={r.event + r.place} className="p-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                <p className="font-orbitron text-xl font-bold text-gradient sm:w-56 flex-shrink-0">{r.place}</p>
                <div>
                  <h3 className="font-bold text-gray-800">{r.event}</h3>
                  <p className="text-gray-600">{r.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitions we follow */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">{t("Competitions We Follow in 2027")}</h2>
            <p className="section-subheading">
              {t("International drone soccer events announced by their organisers. Check the dates with the organiser before you travel.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((e) => (
              <div key={e.link} className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col">
                <div className={`bg-gradient-to-r ${e.gradient} p-6 text-white`}>
                  <div className="text-2xl font-orbitron font-bold mb-2">{e.month}</div>
                  <div className="text-4xl font-orbitron font-bold">{e.days}</div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-orbitron text-xl font-bold mb-2 text-gray-800">{e.name}</h3>
                  <p className="text-gray-600 mb-4 flex-1">{e.details}</p>
                  <p className="text-sm text-gray-500 mb-4">{e.place}</p>
                  <a href={e.link} target="_blank" rel="noopener noreferrer" className="text-primary-blue font-semibold hover:underline">
                    {t("Organiser's website")}{" →"}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-blue to-primary-red">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6">
            {t("Ready to Compete?")}
          </h2>
          <p className="text-xl text-white/90 mb-8">
            {t("Join our training programs and prepare for competitive drone sports")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/apply"
              className="px-8 py-4 bg-white text-primary-blue font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl inline-block transform hover:scale-105"
            >
              {t("Apply Now")}
            </Link>
            <Link
              href="/lessons"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-primary-blue transition-all duration-300 inline-block"
            >
              {t("View Training Programs")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
