import ClickVideo from '@/components/ClickVideo';
import { CallToAction, PageHero, PhotoSplit, SectionHead } from '@/components/PageBlocks';
import { getT } from '@/lib/i18n-server';
import { pageTitle } from '@/lib/page-title';

export const generateMetadata = pageTitle((t) => t("About Team"));

export default async function AboutTeam() {
  const t = await getT();
  const teamMembers = [
    { name: 'Umid Atoyev', photo: 'umid-atoyev', role: t("Founder") },
    { name: 'Kamron Ilyosov', photo: 'kamron-ilyosov', role: t("Co-founder") },
    { name: 'Ibrohim Anvarov', photo: 'ibrohim-anvarov', role: t("Manager") },
    { name: 'Umid Tojimahammatov', photo: 'umid-tojimahammatov', role: t("Drone pilot") },
    { name: 'Elyor Maksudov', photo: 'elyor-maksudov', role: t("Drone pilot") },
    { name: 'Amir Gofurov', photo: 'amir', role: t("Drone pilot") },
    { name: 'Stanislav Smirnov', photo: 'stanislav-smirnov', role: t("Drone pilot") },
    { name: 'Jasurbek Matboboyev', photo: 'jasurbek-matboboyev', role: t("Drone pilot") },
    { name: 'Saidalo Saidbaxramov', photo: 'saidalo-saidbaxramov', role: t("Drone pilot") },
    { name: 'Fayzullo Lutfullayev', photo: 'fayzullo-lutfullayev', role: t("Drone pilot") },
  ];
  const achievements = [
    { place: t("1st place"), image: '/photos/first-place.jpg', position: '30% 40%', text: t("Drone soccer competition of the Shanghai Cooperation Organisation member states, Tashkent, 30 April 2026") + ". " + t("10 countries, 2nd place: China") },
    { place: 'TOP-8', image: '/photos/jeonju-teams.jpg', position: '50% 45%', text: t("FIDA World Cup, Jeonju 2025, Class 40: quarter-final among 14 national teams") },
    { place: t("Round of 16"), image: '/photos/shanghai-uzb.jpg', position: '60% 30%', text: t("FAI World Drone Soccer Championship, Shanghai 2025, Class 20: 28 teams took part") },
  ];

  return (
    <div className="pt-20">
      <PageHero
        title={t("Meet Our Team")}
        text={t("Passionate pilots and experts dedicated to excellence in drone soccer")}
        image="/photos/shanghai-stage.jpg"
        position="50% 55%"
      />

      {/* Section 1: Team Photo */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">{t("Our Team")}</h2>
            <p className="section-subheading">
              {t("United by passion, driven by excellence")}
            </p>
          </div>

          {/* Group Photo */}
          <img
            src="/team/team-photo.jpg"
            alt={t("Team Photo")}
            width={1680}
            height={720}
            className="w-full h-auto rounded-2xl shadow-2xl mb-8"
          />
        </div>
      </section>

      {/* Section 2: Individual Team Members */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">{t("Team Members")}</h2>
            <p className="section-subheading">
              {t("Get to know the pilots and experts behind our success")}
            </p>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl"
              >
                {/* Member photo */}
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <img src={`/team/${member.photo}.webp`} alt={member.name} width={640} height={640} loading="lazy" className="w-full h-full object-cover" />
                </div>

                {/* Member Info */}
                <div className="p-6 text-center">
                  <h3 className="font-orbitron text-xl font-bold text-gray-800 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary-blue font-semibold text-sm">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Team Mission */}
      <PhotoSplit title={t("Our Team Mission")} image="/photos/jeonju-team-balls.jpg" position="88% 40%">
        <p className="text-xl md:text-2xl leading-relaxed mb-6">
          {t("The team was founded in 2025 by Umid Atoyev and Kamron Ilyosov. The same year we represented Uzbekistan at the FIDA World Cup and at the FAI World Drone Soccer Championship.")}
        </p>
        <p className="text-lg text-blue-100 leading-relaxed mb-6">
          {t("We have taught more than 2,000 students and about 60 military teachers and specialists.")}
        </p>
        <p className="text-lg text-blue-100 leading-relaxed">
          {t("We believe in pushing the boundaries of what's possible in drone sports, constantly improving our skills, and sharing our knowledge with aspiring pilots around the world. Together, we're not just a team - we're a family united by our passion for drone soccer.")}
        </p>
      </PhotoSplit>

      {/* The team at the FIDA World Cup */}
      <section className="pt-20 lg:pt-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead title={t("Our Team in Jeonju")} text={t("FIDA World Cup, South Korea, September 2025")} />

          <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-2 lg:h-[46rem]">
            <ClickVideo
              src="/photos/jeonju-build-clip.mp4"
              poster="/photos/jeonju-build-clip.jpg"
              title={t("The team prepares the drones before a match")}
              className="aspect-[9/16] lg:aspect-auto rounded-lg lg:col-span-4 lg:row-span-2"
            />
            <img src="/photos/jeonju-team-flags.jpg" alt={t("Our team and the team of China in Jeonju")} width={1280} height={960} loading="lazy" className="w-full h-full min-h-0 object-cover object-[50%_48%] rounded-lg lg:col-span-8" />
            <img src="/photos/jeonju-airport.jpg" alt={t("Our team at the airport")} loading="lazy" className="w-full h-full min-h-0 object-cover object-[50%_62%] rounded-lg lg:col-span-8" />
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead title={t("Team Achievements")} text={t("Our journey to excellence")} />

          <div className="grid lg:grid-cols-12 lg:grid-rows-2 gap-4">
            {achievements.map((a, i) => (
              <div
                key={a.place}
                className={`relative overflow-hidden rounded-lg text-white ${i === 0 ? 'min-h-[26rem] lg:min-h-[38rem] lg:col-span-7 lg:row-span-2' : 'min-h-[18rem] lg:col-span-5'}`}
              >
                <img src={a.image} alt="" loading="lazy" style={{ objectPosition: a.position }} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081B45] via-[#081B45]/60 via-40% to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <h3 className={`font-orbitron font-bold ${i === 0 ? 'text-5xl sm:text-7xl' : 'text-3xl sm:text-4xl'}`}>{a.place}</h3>
                  <p className={`mt-3 text-blue-50 ${i === 0 ? 'text-lg sm:text-xl max-w-xl' : ''}`}>{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title={t("Join Our Team")}
        text={t("Ready to be part of something extraordinary? Apply now and start your journey with us.")}
        href="/apply"
        button={t("Apply Now")}
      />
    </div>
  );
}
