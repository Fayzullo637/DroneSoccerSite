import { getT } from '@/lib/i18n-server';

export default async function Faq() {
  const t = await getT();
  const questions = [
    [
      t("What is drone soccer?"),
      t("A team game: the pilots fly drones inside protective spheres, and the Striker scores by flying through the opponent's ring."),
    ],
    [
      t("From what age can I join?"),
      t("The application form has no age limit. If you are under 18, we also need the name, phone number and consent of your parent or guardian."),
    ],
    [
      t("Do I need my own drone?"),
      t("You can apply without a drone. Write to us on Telegram @atoyevu and we will tell you what the training needs."),
    ],
    [
      t("I have never flown a drone. Can I apply?"),
      t("Yes. Choose “No Experience” in the application form."),
    ],
    [
      t("How do I join?"),
      t("Fill in the application form on this site. We will contact you within 2-3 business days."),
    ],
    [
      t("Where is the training and how much does it cost?"),
      t("Write to us on Telegram @atoyevu or call +998 94 132 15 55: we will tell you the place, the time and the price."),
    ],
    [
      t("What is the difference between Class 40 and Class 20?"),
      t("The size of the drone ball: up to 40 cm in Class 40 and up to 20 cm in Class 20. In Class 40 there are 5 pilots in a team, in Class 20 there are 3 (FAI) or 5 (FIDA)."),
    ],
    [
      t("Can you show drone soccer at our school or event?"),
      t("We have already shown it at a school, at universities and at camps. Write to us on Telegram @atoyevu."),
    ],
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-heading">{t("Frequently Asked Questions")}</h2>
        </div>
        <div className="space-y-4">
          {questions.map(([question, answer]) => (
            <details key={question} className="group bg-white rounded-2xl border border-gray-100 shadow-sm">
              <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-semibold text-lg text-gray-800">
                {question}
                <svg className="w-5 h-5 flex-shrink-0 text-primary-blue transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="px-6 pb-6 text-gray-600 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
