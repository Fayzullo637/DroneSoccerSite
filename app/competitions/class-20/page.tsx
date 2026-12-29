import Link from 'next/link';
import { getT } from '@/lib/i18n-server';

export default async function Class20Page() {
  const t = await getT();
  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-red to-red-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-orbitron text-4xl md:text-6xl font-bold mb-6">
            {t("Dronesoccer 20 Class")}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl">
            {t("The light class of drone soccer, played with 20 cm drones")}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Overview */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="font-orbitron text-3xl font-bold text-gray-900 mb-6">{t("Competition Overview")}</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              {t("In Class 20 every drone flies inside a protective sphere 20 centimetres in diameter. There is no separate ball: a goal counts when the Striker's drone passes completely through the opponent's ring.")}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              {t("International matches follow one of two rule books: FAI class F9A-B or FIDA Class 20. Their numbers differ, so check which rules your competition uses.")}
            </p>
          </div>

          {/* Technical Specifications */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="font-orbitron text-3xl font-bold text-gray-900 mb-6">{t("Technical Specifications")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-l-4 border-primary-red pl-6">
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("Drone Requirements")}</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><span className="font-semibold">{t("Sphere diameter, FAI:")}</span>{" "}{t("20 cm (+2 cm)")}</li>
                  <li><span className="font-semibold">{t("Sphere diameter, FIDA:")}</span>{" "}{t("20 cm (±1 cm)")}</li>
                  <li><span className="font-semibold">{t("Maximum weight, FAI:")}</span> 300 g</li>
                  <li><span className="font-semibold">{t("Maximum weight, FIDA:")}</span> 110 g</li>
                  <li><span className="font-semibold">{t("Battery, FAI:")}</span>{" "}{t("up to 4S")}</li>
                  <li><span className="font-semibold">{t("FPV goggles:")}</span>{" "}{t("not required")}</li>
                </ul>
              </div>
              <div className="border-l-4 border-primary-blue pl-6">
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("Arena Specifications")}</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><span className="font-semibold">{t("Field, FAI:")}</span>{" "}{t("6 x 3 x 3 m (recommended)")}</li>
                  <li><span className="font-semibold">{t("Field, FIDA:")}</span> 8 x 4 x 3 m</li>
                  <li><span className="font-semibold">{t("Ring, FAI:")}</span>{" "}{t("40 cm inside, 70 cm outside (recommended)")}</li>
                  <li><span className="font-semibold">{t("Ring, FIDA:")}</span>{" "}{t("30 cm inside, 50 cm outside")}</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Competition Format */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="font-orbitron text-3xl font-bold text-gray-900 mb-6">{t("Competition Format")}</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("Match Structure")}</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>{t("FAI World Championship: 3 players on the field, 1 Striker")}</li>
                  <li>{t("FIDA: 5 players on the field, two of them are Strikers")}</li>
                  <li>{t("The match is 3 sets of 3 minutes under both rule books")}</li>
                  <li>{t("Break between sets: 2–3 minutes (FAI), at least 5 minutes (FIDA)")}</li>
                  <li>{t("Only a Striker can score")}</li>
                </ul>
              </div>
              <div>
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("Tashkent Festival Rules, 2026")}</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>{t("The “Kelajak muhandislari” festival used its own local rules, Class 20 only")}</li>
                  <li>{t("3 players: 1 attacker and 2 defenders")}</li>
                  <li>{t("2 periods of 3 minutes")}</li>
                  <li>{t("Drone up to 310 g, field 6 x 3 x 3 m")}</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Rules and Regulations */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="font-orbitron text-3xl font-bold text-gray-900 mb-6">{t("Rules and Regulations")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("Permitted Actions")}</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>{t("Controlled contact between drones")}</li>
                  <li>{t("Defensive positioning and interception")}</li>
                  <li>{t("Strategic movement and positioning")}</li>
                </ul>
              </div>
              <div>
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("Prohibited Actions")}</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>{t("Excessive aggressive contact or ramming")}</li>
                  <li>{t("Flying outside designated boundaries")}</li>
                  <li>{t("Dangerous or reckless piloting behavior")}</li>
                  <li>{t("Tampering with opponent equipment")}</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-100 rounded-2xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="font-orbitron text-3xl font-bold text-gray-900 mb-6">{t("Educational Benefits")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <svg className="w-8 h-8 text-primary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{t("STEM Learning")}</h3>
                <p className="text-sm text-gray-600">{t("Applied physics, electronics, and engineering concepts")}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <svg className="w-8 h-8 text-primary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{t("Teamwork")}</h3>
                <p className="text-sm text-gray-600">{t("Collaboration and communication skills development")}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <svg className="w-8 h-8 text-primary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{t("Quick Reflexes")}</h3>
                <p className="text-sm text-gray-600">{t("Hand-eye coordination and reaction time improvement")}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <svg className="w-8 h-8 text-primary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{t("Discipline")}</h3>
                <p className="text-sm text-gray-600">{t("Focus, practice habits, and competitive ethics")}</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-primary-red to-red-700 rounded-2xl shadow-lg p-8 md:p-12 text-center text-white">
            <h2 className="font-orbitron text-3xl font-bold mb-4">{t("Start Your Journey")}</h2>
            <p className="text-xl mb-8 text-white/90">
              {t("Want to play in Class 20? Send us an application")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/apply"
                className="px-8 py-4 bg-white text-primary-red font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
              >
                {t("Join Class 20")}
              </Link>
              <Link
                href="/lessons"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-lg hover:bg-white/20 transition-all duration-300 border-2 border-white inline-block"
              >
                {t("Beginner Training")}
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
