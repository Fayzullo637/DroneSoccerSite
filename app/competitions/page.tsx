import Link from 'next/link';
import { CallToAction, PageHero, SectionHead, SpeedLine } from '@/components/PageBlocks';
import { getT } from '@/lib/i18n-server';
import { pageTitle } from '@/lib/page-title';

export const generateMetadata = pageTitle((t) => t("Competitions"));

export default async function Competitions() {
  const t = await getT();
  const results = [
    {
      place: t("1st place"),
      event: t("Drone soccer competition of the Shanghai Cooperation Organisation member states"),
      details: `${t("Tashkent, 30 April 2026")}. ${t("10 countries, 2nd place: China")}`,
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

  const disciplines = [
    {
      id: 'class40', title: t("Drone Soccer Class 40"), kind: t("Professional Competition Class"),
      image: '/photos/jeonju-build.jpg', position: '60% 40%',
      text: t("The premier competitive class featuring 40cm spherical drones in intense 5v5 team matches. Experience the full power and strategic depth of professional drone soccer."),
      facts: [
        [t("Drone Specifications"), t("40 cm protective sphere, up to 1.2 kg (FAI) or 1.1 kg (FIDA)")],
        [t("Team Format"), t("5 pilots per team, 3 sets of 3 minutes")],
        [t("Competition Level"), t("FAI World Drone Soccer Championship and FIDA World Cup")],
      ],
      button: t("Register for Class 40"),
    },
    {
      id: 'class20', title: t("Drone Soccer Class 20"), kind: t("Light and Agile Class"),
      image: '/photos/cage-class-20.jpg', position: '60% 40%',
      text: t("The light 20 cm class for fast indoor matches. The FAI holds a separate world championship in it."),
      facts: [
        [t("Drone Specifications"), t("20 cm protective sphere, up to 300 g (FAI) or 110 g (FIDA)")],
        [t("Team Format"), t("3 pilots per team at the FAI World Championship, 5 under FIDA rules; sets of 3 minutes")],
        [t("Competition Level"), t("FAI World Drone Soccer Championship and FIDA World Cup")],
      ],
      button: t("Register for Class 20"),
    },
    {
      id: 'racing', title: t("Drone Racing"), kind: t("FPV Speed Competition"),
      image: '/photos/simulator.jpg', position: '75% 50%',
      text: t("Pure speed and precision piloting. Navigate complex 3D courses at breakneck speeds in first-person view (FPV) competitions that push the limits of both pilot and machine."),
      facts: [
        [t("Race Format"), t("Individual time trials and head-to-head racing")],
        [t("Track Types"), t("Indoor technical courses and outdoor speed circuits")],
        [t("Competition Level"), t("FAI competitions in class F9U")],
      ],
      button: t("Register for Racing"),
    },
  ];

  const events = [
    {
      month: t("February"), days: '20–21',
      name: 'Liberty Drone Fest',
      details: t("A FIDA USA event"),
      place: t("Jersey City, USA"),
      link: 'https://fidausa.com/events-registrations/',
    },
    {
      month: t("June"), days: '26–27',
      name: 'World Robot Caspian Cup',
      details: t("Drone soccer for players aged 12–16"),
      place: t("Baku, Azerbaijan"),
      link: 'https://wrc.az/categories/drone-football/',
    },
    {
      month: t("July"), days: '2027',
      name: t("FAI World Drone Soccer Championship"),
      details: t("At most two teams from each country in each class"),
      place: t("New York State, USA"),
      link: 'https://www.2027wdsc.org/',
    },
  ];

  return (
    <div className="pt-20">
      <PageHero
        title={t("Competitions")}
        text={t("Compete at the highest level in drone soccer and racing events worldwide")}
        image="/photos/jeonju-teams.jpg"
        position="50% 45%"
      />

      {/* Class 40, Class 20 and racing: the photo changes sides */}
      {disciplines.map((d, i) => (
        <section key={d.id} id={d.id} className={`overflow-hidden lg:grid lg:grid-cols-2 ${i % 2 ? 'bg-gray-100' : 'bg-white'}`}>
          <div className={`relative h-72 sm:h-[28rem] lg:h-auto ${i % 2 ? '' : 'lg:order-2'}`}>
            <img
              src={d.image}
              alt=""
              loading="lazy"
              style={{ objectPosition: d.position }}
              className={`absolute inset-0 w-full h-full object-cover ${i % 2 ? 'lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]' : 'lg:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]'}`}
            />
          </div>
          <div className={`px-4 sm:px-6 py-14 lg:py-24 lg:w-full lg:max-w-[40rem] ${i % 2 ? 'lg:pl-10 lg:pr-8' : 'lg:pl-8 lg:pr-10 lg:justify-self-end'}`}>
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-900 text-balance">{d.title}</h2>
            <p className="text-lg font-semibold text-[#1D4FC4] mt-3">{d.kind}</p>
            <SpeedLine className="w-40 bg-[#E30F13] mt-4 mb-6" />
            <p className="text-xl text-gray-700 leading-relaxed mb-8">{d.text}</p>
            <dl className="divide-y divide-gray-300 border-y border-gray-300 mb-9">
              {d.facts.map(([name, value]) => (
                <div key={name} className="py-4 sm:grid sm:grid-cols-[11rem_1fr] gap-6">
                  <dt className="font-bold text-gray-900">{name}</dt>
                  <dd className="text-gray-700">{value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/apply" className="inline-block px-8 py-4 bg-primary-blue text-white font-bold rounded-lg hover:bg-blue-800 transition-colors">
              {d.button}
            </Link>
          </div>
        </section>
      ))}

      {/* Our Results */}
      <section id="results" className="py-20 lg:py-24 bg-[#081B45] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold">{t("Our Results")}</h2>
          <p className="text-xl text-blue-100 mt-5 mb-12">{t("How the team of Uzbekistan has played so far")}</p>

          <ol>
            {results.map((r, i) => (
              <li key={r.event + r.place} className={`grid md:grid-cols-[26rem_1fr] gap-3 md:gap-10 md:items-center ${i === 0 ? 'pb-10' : 'py-6 border-t border-white/20'}`}>
                <div>
                  <p className={`font-orbitron font-bold ${i === 0 ? 'text-5xl sm:text-6xl' : 'text-2xl sm:text-3xl'}`}>{r.place}</p>
                  {i === 0 && <SpeedLine className="w-full mt-3 bg-[#E30F13]" />}
                </div>
                <div>
                  <h3 className={`font-bold ${i === 0 ? 'text-2xl' : 'text-lg'}`}>{r.event}</h3>
                  <p className={`text-blue-100 mt-1 ${i === 0 ? 'text-lg' : ''}`}>{r.details}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Competitions we follow */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            title={t("Competitions We Follow in 2027")}
            text={t("International drone soccer events announced by their organisers. Check the dates with the organiser before you travel.")}
          />

          <div className="border-t border-gray-300">
            {events.map((e) => (
              <div key={e.link} className="py-8 border-b border-gray-300 grid md:grid-cols-[17rem_1fr_auto] gap-4 md:gap-10 md:items-center">
                <p className="font-orbitron font-bold text-[#081B45]">
                  <span className="block text-4xl lg:text-5xl whitespace-nowrap">{e.days}</span>
                  <span className="block text-xl text-[#C40D12] mt-1">{e.month}</span>
                </p>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{e.name}</h3>
                  <p className="text-lg text-gray-700 mt-1">{e.place}</p>
                  <p className="text-gray-600 mt-1">{e.details}</p>
                </div>
                <a href={e.link} target="_blank" rel="noopener noreferrer" className="justify-self-start px-6 py-3 border-2 border-primary-blue text-primary-blue font-bold rounded-lg hover:bg-primary-blue hover:text-white transition-colors">
                  {t("Organiser's website")}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title={t("Ready to Compete?")}
        text={t("Join our training programs and prepare for competitive drone sports")}
        href="/apply"
        button={t("Apply Now")}
        more={{ href: '/lessons', label: t("View Training Programs") }}
      />
    </div>
  );
}
