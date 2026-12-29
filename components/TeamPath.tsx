import { getT } from '@/lib/i18n-server';

/** The numbers on the home page, told as the team's path. The bars are the speed lines of the logo and grow with each step. */
export default async function TeamPath() {
  const t = await getT();
  const steps = [
    { value: '2024', text: t("The year our team was founded"), bar: 'w-[38%] bg-[#2364EB]' },
    { value: 'TOP-8', text: t("FIDA World Cup, Jeonju 2025, Class 40"), bar: 'w-[68%] bg-[#2364EB]' },
    { value: t("1st place"), text: t("Shanghai Cooperation Organisation countries, Tashkent 2026"), bar: 'w-full bg-[#E30F13]' },
  ];

  return (
    <section className="relative bg-[#081B45] text-white overflow-hidden lg:grid lg:grid-cols-2">
      <div className="px-4 sm:px-6 lg:pl-8 lg:pr-12 py-16 lg:py-24 lg:w-full lg:max-w-[40rem] lg:justify-self-end">
        <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">{t("Drone Soccer by the Numbers")}</h2>
        <p className="text-xl text-blue-100 mb-12">{t("The sport in the world and our place in it")}</p>

        <ol className="space-y-9">
          {steps.map((step) => (
            <li key={step.value}>
              <div className="font-orbitron text-5xl sm:text-6xl font-bold whitespace-nowrap">{step.value}</div>
              <div aria-hidden className={`h-2.5 mt-3 mb-3 [clip-path:polygon(0_55%,100%_0,99%_100%)] ${step.bar}`} />
              <p className="text-lg text-blue-50">{step.text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-12 text-lg text-blue-100">
          <span className="font-orbitron text-3xl font-bold text-white mr-3">30+</span>
          {t("Countries play it, according to FIDA")}
        </p>
      </div>

      <div className="relative h-80 sm:h-[28rem] lg:h-auto">
        <img
          src="/news-images/2026-04-first-place.jpg"
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]"
        />
      </div>
    </section>
  );
}
