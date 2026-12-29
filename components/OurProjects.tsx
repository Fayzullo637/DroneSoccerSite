'use client';

import { useT } from '@/components/I18n';

/** The team's own simulator and learning platform. Used on the home and lessons pages. */
export default function OurProjects() {
  const t = useT();
  const projects = [
    {
      name: 'Parvoz',
      image: '/projects/parvoz.jpg', width: 1600, height: 894,
      kind: t("FPV drone simulator"),
      text: t("Runs right in the browser: practise flying, learn the controls, race the courses and fly with other pilots online."),
      link: 'https://parvoz-sim.uz',
    },
    {
      name: 'Dronchi',
      image: '/projects/dronchi.jpg', width: 1440, height: 690,
      kind: t("Learning platform"),
      text: t("Learn to fly drones and FPV step by step: courses, practice grounds and a certificate on one platform."),
      link: 'https://dronchi-v2.vercel.app',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 lg:mb-16">
          <h2 className="section-heading">{t("Our Projects")}</h2>
          <p className="text-xl text-gray-600">{t("We are building our own simulator and learning platform")}</p>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {projects.map((project, i) => (
            <div key={project.name} className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("Open {name}", { name: project.name })}
                className={`lg:col-span-7 block rounded-lg overflow-hidden ring-1 ring-gray-200 shadow-xl hover:ring-2 hover:ring-primary-blue transition ${i % 2 ? 'lg:order-2' : ''}`}
              >
                <img src={project.image} alt="" width={project.width} height={project.height} loading="lazy" className="w-full h-auto" />
              </a>
              <div className="lg:col-span-5">
                <h3 className="font-orbitron text-4xl lg:text-5xl font-bold text-gray-900 mb-3">{project.name}</h3>
                <p className="text-lg font-semibold text-primary-blue mb-4">
                  {project.kind}
                  <span className="font-normal text-gray-500"> ({t("In development").toLowerCase()})</span>
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-7">{project.text}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-7 py-3.5 bg-primary-blue text-white font-bold rounded-lg hover:bg-blue-800 transition-colors"
                >
                  {t("Open {name}", { name: project.name })}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
