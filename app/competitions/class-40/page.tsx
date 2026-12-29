import Link from 'next/link';
import { getT } from '@/lib/i18n-server';

export default async function Class40Page() {
  const t = await getT();
  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-orbitron text-4xl md:text-6xl font-bold mb-6">
            {t("Dronesoccer 40 Class")}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl">
            {t("The main class of drone soccer, played with 40 cm drones")}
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
              {t("In Class 40 every drone flies inside a protective sphere 40 centimetres in diameter. Five pilots play on each side, and only one of them, the Striker, can score: the Striker's drone must pass completely through the opponent's ring.")}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              {t("International matches follow one of two rule books: FAI class F9A-A or FIDA Class 40. Their numbers differ, so check which rules your competition uses.")}
            </p>
          </div>

          {/* Technical Specifications */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8">
            <h2 className="font-orbitron text-3xl font-bold text-gray-900 mb-6">{t("Technical Specifications")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-l-4 border-primary-blue pl-6">
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("Drone Requirements")}</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><span className="font-semibold">{t("Sphere diameter, FAI:")}</span>{" "}{t("40 cm (+2 cm)")}</li>
                  <li><span className="font-semibold">{t("Sphere diameter, FIDA:")}</span>{" "}{t("40 cm (±2 cm)")}</li>
                  <li><span className="font-semibold">{t("Maximum weight, FAI:")}</span>{" "}{t("1.2 kg")}</li>
                  <li><span className="font-semibold">{t("Maximum weight, FIDA:")}</span>{" "}{t("1.1 kg")}</li>
                  <li><span className="font-semibold">{t("Battery, FAI:")}</span>{" "}{t("up to 6S")}</li>
                  <li><span className="font-semibold">{t("FPV goggles:")}</span>{" "}{t("not required")}</li>
                </ul>
              </div>
              <div className="border-l-4 border-primary-red pl-6">
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("Arena Specifications")}</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><span className="font-semibold">{t("Field, FAI:")}</span>{" "}{t("14 x 7 x 5 m (recommended)")}</li>
                  <li><span className="font-semibold">{t("Field, FIDA:")}</span> 10–20 x 5–10 x 4–5 m</li>
                  <li><span className="font-semibold">{t("Ring, FAI and FIDA:")}</span>{" "}{t("60 cm inside, 100 cm outside")}</li>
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
                  <li>{t("5 players on the field, only 1 Striker scores")}</li>
                  <li>{t("FIDA roles: Striker, Guide, Libero, Sweeper, Keeper")}</li>
                  <li>{t("The match is 3 sets of 3 minutes under both rule books")}</li>
                  <li>{t("Break between sets: 2–3 minutes (FAI), at least 5 minutes (FIDA)")}</li>
                </ul>
              </div>
              <div>
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("After a Goal and in a Draw")}</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>{t("FAI: after a goal all drones of the scoring team return to their own half")}</li>
                  <li>{t("FIDA: after a goal the scoring team's drones return from the opponent's half")}</li>
                  <li>{t("FAI: the organiser announces in advance how a draw is settled")}</li>
                  <li>{t("FIDA: a draw is settled by one extra set, then penalties")}</li>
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
                  <li>{t("Physical contact between drones (ramming, blocking)")}</li>
                  <li>{t("Strategic positioning and zone defense")}</li>
                  <li>{t("Coordinated team offensive strategies")}</li>
                  <li>{t("Quick directional changes and aerial maneuvers")}</li>
                </ul>
              </div>
              <div>
                <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-3">{t("Prohibited Actions")}</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>{t("Intentional collision with goal structure")}</li>
                  <li>{t("Flying outside designated play area (out of bounds)")}</li>
                  <li>{t("Unsportsmanlike conduct or dangerous flying")}</li>
                  <li>{t("Use of unauthorized equipment or modifications")}</li>
                </ul>
              </div>
            </div>
          </div>

            {/* Championship Information */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-lg p-8 md:p-12 mb-8">
              <h2 className="font-orbitron text-3xl font-bold text-gray-900 mb-6">{t("World Competitions")}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow">
                  <h3 className="font-orbitron text-lg font-bold text-gray-800 mb-2">{t("FAI World Drone Soccer Championship")}</h3>
                  <p className="text-gray-600 text-sm">{t("At most two teams from each country in each class. Our result: group stage in Class 40, Shanghai 2025. The next one is in July 2027 in New York State, USA.")}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow">
                  <h3 className="font-orbitron text-lg font-bold text-gray-800 mb-2">FIDA World Cup</h3>
                  <p className="text-gray-600 text-sm">{t("Our result: TOP-8 in Class 40, Jeonju 2025, quarter-final among 14 national teams.")}</p>
                </div>
              </div>
            </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-primary-blue to-primary-red rounded-2xl shadow-lg p-8 md:p-12 text-center text-white">
            <h2 className="font-orbitron text-3xl font-bold mb-4">{t("Ready to Compete?")}</h2>
            <p className="text-xl mb-8 text-white/90">
              {t("Join our elite drone soccer program and compete at the highest level")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/apply"
                className="px-8 py-4 bg-white text-primary-blue font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
              >
                {t("Apply to Team")}
              </Link>
              <Link
                href="/lessons"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-lg hover:bg-white/20 transition-all duration-300 border-2 border-white inline-block"
              >
                {t("Training Programs")}
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
