'use client';

import { useT } from '@/components/I18n';

/** The team's own simulator and learning platform. Used on the home and lessons pages. */
export default function OurProjects() {
  const t = useT();
  const projects = [
    {
      name: 'Parvoz',
      kind: t("FPV drone simulator"),
      text: t("Runs right in the browser: practise flying, learn the controls, race the courses and fly with other pilots online."),
      link: 'https://parvoz-sim.uz',
      gradient: 'from-primary-blue to-blue-700',
    },
    {
      name: 'Dronchi',
      kind: t("Learning platform"),
      text: t("Learn to fly drones and FPV step by step: courses, practice grounds and a certificate on one platform."),
      link: 'https://dronchi-v2.vercel.app',
      gradient: 'from-primary-red to-red-700',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-heading">{t("Our Projects")}</h2>
          <p className="section-subheading">{t("We are building our own simulator and learning platform")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.name} className={`bg-gradient-to-br ${project.gradient} rounded-2xl shadow-lg p-8 text-white flex flex-col`}>
              <span className="self-start px-3 py-1 mb-4 bg-white/20 rounded-full text-sm font-semibold">{t("In development")}</span>
              <h3 className="font-orbitron text-3xl font-bold mb-2">{project.name}</h3>
              <p className="text-lg font-semibold text-white/90 mb-3">{project.kind}</p>
              <p className="text-white/90 leading-relaxed flex-1 mb-6">{project.text}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start px-6 py-3 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition-colors"
              >
                {t("Open {name}", { name: project.name })} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
