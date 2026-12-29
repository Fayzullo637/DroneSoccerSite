import Link from 'next/link';
import { getT } from '@/lib/i18n-server';

export default async function AboutDroneSoccer() {
  const t = await getT();
  const winners = [
    { event: t("Jeonju, Class 40"), teams: t("South Korea, China, Singapore") },
    { event: t("Jeonju, Class 20"), teams: t("Japan, South Korea, Malaysia") },
    { event: t("Shanghai, Class 40"), teams: t("China 2, China 1, South Korea 1") },
    { event: t("Shanghai, Class 20"), teams: t("China 1, China 2, South Korea 1") },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] bg-gradient-to-r from-primary-blue to-primary-red flex items-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up">
            {t("About Drone Soccer")}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl animate-fade-in-up animation-delay-200">
            {t("The future of competitive sports is here - high-speed, high-tech, and incredibly exciting")}
          </p>
        </div>
      </section>

      {/* Section 1: What is Drone Soccer? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Text Content */}
            <div>
              <h2 className="section-heading">{t("What is Drone Soccer?")}</h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  {t("Drone Soccer is an innovative team sport that combines the excitement of traditional soccer with cutting-edge drone technology. Two teams of pilots compete to score goals by flying their drones through the opposing team's goal ring.")}
                </p>
                <p>
                  {t("There is no separate ball. Only the Striker scores: the Striker's drone must pass completely through the opponent's ring. In Class 40 there are 5 pilots in a team, in Class 20 there are 3 (FAI) or 5 (FIDA). Every drone flies inside a protective sphere.")}
                </p>
                <p>
                  {t("Drone soccer was created in 2016 in Jeonju, South Korea. International competitions are held by two federations: the FAI and FIDA.")}
                </p>
              </div>
            </div>

            {/* Video/Image Content */}
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-blue-900 via-purple-700 to-red-700 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
                {/* Placeholder for video */}
                <div className="text-center text-white p-8">
                  <svg className="w-24 h-24 mx-auto mb-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <p className="font-orbitron text-xl font-bold">{t("Watch Drone Soccer in Action")}</p>
                  <p className="text-sm mt-2 opacity-80">{t("Video content coming soon")}</p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-red rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary-blue rounded-full opacity-20 blur-2xl"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 2: Mission & Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">{t("Our Mission & Values")}</h2>
            <p className="section-subheading">
              {t("Building the future of competitive drone sports through innovation, education, and community")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Value 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-blue to-blue-700 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-orbitron font-bold text-center mb-4 text-gray-800">{t("Innovation")}</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {t("Pushing the boundaries of drone technology and competitive sports to create unprecedented experiences for pilots and spectators alike.")}
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-red to-red-700 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-orbitron font-bold text-center mb-4 text-gray-800">{t("Education")}</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {t("Providing comprehensive training programs that make drone soccer accessible to everyone, from complete beginners to professional athletes.")}
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-orbitron font-bold text-center mb-4 text-gray-800">{t("Community")}</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {t("Building a global network of passionate pilots, teams, and fans who share a love for drone sports and technological advancement.")}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Section 3: Global Impact - Statistics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">{t("Drone Soccer in the World")}</h2>
            <p className="section-subheading">
              {t("The two biggest competitions of 2025")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

              {/* Statistics Cards */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-primary-blue to-blue-700 p-8 rounded-2xl text-white">
                  <h3 className="text-3xl md:text-4xl font-orbitron font-bold mb-4">{t("33 countries")}</h3>
                  <p className="text-xl font-semibold mb-2">{t("FIDA World Cup, Jeonju 2025")}</p>
                  <p className="text-white/80">{t("1,600 participants")}</p>
                </div>
                <div className="bg-gradient-to-br from-primary-red to-red-700 p-8 rounded-2xl text-white">
                  <h3 className="text-3xl md:text-4xl font-orbitron font-bold mb-4">{t("46 teams")}</h3>
                  <p className="text-xl font-semibold mb-2">{t("FAI World Drone Soccer Championship, Shanghai 2025")}</p>
                  <p className="text-white/80">{t("18 countries and regions")}</p>
                </div>
              </div>

              {/* Winners */}
              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="font-orbitron font-bold text-xl mb-4 text-gray-800">{t("Winners of 2025")}</h4>
                <ul className="space-y-3">
                  {winners.map((w) => (
                    <li key={w.event} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-primary-blue mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                    </svg>
                      <span><span className="font-semibold">{w.event}:</span> {w.teams}</span>
                    </li>
                  ))}
                </ul>
              </div>

          </div>
        </div>
      </section>

      {/* Section 4: Our Goal */}
      <section className="py-20 bg-gradient-to-r from-primary-blue to-primary-red">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-8">{t("Our Goal")}</h2>
          <p className="text-xl md:text-2xl leading-relaxed mb-8">
            {t("To establish drone soccer as a premier global sport, recognized for its innovation, accessibility, and ability to unite technology enthusiasts and athletes from all backgrounds.")}
          </p>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            {t("We envision a future where drone soccer is played in schools, universities, and professional leagues worldwide - inspiring the next generation of pilots, engineers, and innovators to push the boundaries of what's possible in competitive sports.")}
          </p>
        </div>
      </section>

      {/* Section 5: CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            {t("Join the Movement")}
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            {t("Be part of the drone soccer revolution. Whether you're a beginner or an experienced pilot, there's a place for you in our community.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/apply"
              className="px-8 py-4 bg-gradient-to-r from-primary-blue to-primary-red text-white font-bold rounded-lg hover:shadow-2xl transition-all duration-300 inline-block transform hover:scale-105"
            >
              {t("Register Now")}
            </Link>
            <Link
              href="/lessons"
              className="px-8 py-4 bg-white text-primary-blue border-2 border-primary-blue font-bold rounded-lg hover:bg-primary-blue hover:text-white transition-all duration-300 inline-block"
            >
              {t("View Courses")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
