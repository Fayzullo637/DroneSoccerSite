import { CallToAction, PageHero, PhotoSplit, SectionHead, SpeedLine } from '@/components/PageBlocks';
import { getT } from '@/lib/i18n-server';
import { pageTitle } from '@/lib/page-title';

export const generateMetadata = pageTitle((t) => t("About Drone Soccer"));

// Highlights 3, FAI World Drone Soccer Championship 2025, Shanghai (FAI Air Sports Channel)
const VIDEO_ID = 'zNUZULjjWAk';

export default async function AboutDroneSoccer() {
  const t = await getT();
  const team = (country: string, n: number) => t("{country}, team {n}", { country, n });
  const [korea, china, japan, singapore, malaysia] = [t("South Korea"), t("China"), t("Japan"), t("Singapore"), t("Malaysia")];
  const values = [
    { name: t("Innovation"), text: t("Pushing the boundaries of drone technology and competitive sports to create unprecedented experiences for pilots and spectators alike.") },
    { name: t("Education"), text: t("Providing comprehensive training programs that make drone soccer accessible to everyone, from complete beginners to professional athletes.") },
    { name: t("Community"), text: t("Building a global network of passionate pilots, teams, and fans who share a love for drone sports and technological advancement.") },
  ];
  const cups = [
    {
      size: t("33 countries"), name: t("FIDA World Cup, Jeonju 2025"), more: t("1,600 participants"), color: 'bg-[#2364EB]',
      classes: [
        { id: 'fida-40', name: t("Class 40 winners"), top: [['kr', korea], ['cn', china], ['sg', singapore]], ours: 'TOP-8' },
        { id: 'fida-20', name: t("Class 20 winners"), top: [['jp', japan], ['kr', korea], ['my', malaysia]], ours: t("Round of 16") },
      ],
    },
    {
      size: t("46 teams"), name: t("FAI World Drone Soccer Championship, Shanghai 2025"), more: t("18 countries and regions"), color: 'bg-[#E30F13]',
      classes: [
        { id: 'fai-40', name: t("Class 40 winners"), top: [['cn', team(china, 2)], ['cn', team(china, 1)], ['kr', team(korea, 1)]], ours: t("Group stage") },
        { id: 'fai-20', name: t("Class 20 winners"), top: [['cn', team(china, 1)], ['cn', team(china, 2)], ['kr', team(korea, 1)]], ours: t("Round of 16") },
      ],
    },
  ];
  const medals = ['bg-[#F2B705] text-[#081B45]', 'bg-[#C3CBD6] text-[#081B45]', 'bg-[#A85F27] text-white'];

  return (
    <div className="pt-20">
      <PageHero
        title={t("About Drone Soccer")}
        text={t("The future of competitive sports is here - high-speed, high-tech, and incredibly exciting")}
        image="/photos/field.jpg"
        position="60% 50%"
      />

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
              <div className="aspect-video bg-[#081B45] rounded-lg shadow-xl overflow-hidden">
                {/* Plays silently in a loop; the sound is turned on in the player */}
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&playsinline=1&rel=0`}
                  title={t("Watch Drone Soccer in Action")}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full"
                ></iframe>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Section 2: Mission & Values */}
      <section className="py-20 lg:py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <SectionHead
              title={t("Our Mission & Values")}
              text={t("Building the future of competitive drone sports through innovation, education, and community")}
            />
          </div>
          <dl className="lg:col-span-7 divide-y divide-gray-300 border-y border-gray-300">
            {values.map((value) => (
              <div key={value.name} className="py-8 sm:grid sm:grid-cols-[13rem_1fr] gap-8">
                <dt className="font-orbitron text-2xl font-bold text-[#1D4FC4] mb-2">{value.name}</dt>
                <dd className="text-lg text-gray-700 leading-relaxed">{value.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Section 3: the two biggest competitions */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead title={t("Drone Soccer in the World")} text={t("The two biggest competitions of 2025")} />

          <div className="grid lg:grid-cols-2 gap-16">
            {cups.map((cup) => (
              <div key={cup.name}>
                <p className="font-orbitron text-4xl sm:text-5xl lg:text-6xl font-bold text-[#081B45]">{cup.size}</p>
                <SpeedLine className={`w-full mt-4 mb-5 ${cup.color}`} />
                <h3 className="text-xl font-bold text-gray-900">{cup.name}</h3>
                <p className="text-lg text-gray-600 mt-1">{cup.more}</p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-10 mt-9">
                  {cup.classes.map((group) => (
                    <div key={group.id}>
                      <h4 className="text-lg font-bold text-gray-900 mb-3">{group.name}</h4>
                      <ol data-winners={group.id} className="space-y-3">
                        {group.top.map(([flag, name], i) => (
                          <li key={name} className="flex items-center gap-3 text-lg text-gray-900">
                            <span className={`w-9 h-9 flex-shrink-0 rounded-full grid place-items-center font-orbitron font-bold ${medals[i]}`}>{i + 1}</span>{' '}
                            <img src={`/flags/${flag}.svg`} alt="" width={36} height={24} className="w-9 h-6 flex-shrink-0 ring-1 ring-gray-300" />
                            <span className={i === 0 ? 'font-bold' : ''}>{name}</span>
                          </li>
                        ))}
                        <li className="flex items-center gap-3 mt-5 px-3 py-3 -mx-3 bg-[#081B45] text-white rounded">
                          <img src="/flags/uz.svg" alt="" width={36} height={24} className="w-9 h-6 flex-shrink-0" />
                          <span>{t("Uzbekistan")}</span>{' '}
                          <span className="ml-auto font-bold text-right">{group.ours}</span>
                        </li>
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Our Goal */}
      <PhotoSplit title={t("Our Goal")} image="/photos/turin-group.jpg" position="70% 0%">
        <p className="text-xl md:text-2xl leading-relaxed mb-6">
          {t("To establish drone soccer as a premier global sport, recognized for its innovation, accessibility, and ability to unite technology enthusiasts and athletes from all backgrounds.")}
        </p>
        <p className="text-lg text-blue-100 leading-relaxed">
          {t("We envision a future where drone soccer is played in schools, universities, and professional leagues worldwide - inspiring the next generation of pilots, engineers, and innovators to push the boundaries of what's possible in competitive sports.")}
        </p>
      </PhotoSplit>

      <CallToAction
        title={t("Join the Movement")}
        text={t("Be part of the drone soccer revolution. Whether you're a beginner or an experienced pilot, there's a place for you in our community.")}
        href="/apply"
        button={t("Register Now")}
        more={{ href: '/lessons', label: t("View Courses") }}
      />
    </div>
  );
}
