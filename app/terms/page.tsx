import Link from 'next/link';
import { getT } from '@/lib/i18n-server';

export async function generateMetadata() {
  const t = await getT();
  return { title: `${t("Terms of Service")} | Drone Soccer`, description: t("Terms and conditions for using the Drone Soccer platform and courses.") };
}

export default async function TermsPage() {
  const t = await getT();
  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-16">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <h1 className="font-orbitron text-3xl font-bold text-gray-900 mb-2">{t("Terms of Service")}</h1>
          <p className="text-gray-400 text-sm mb-8">{t("Last updated: March 2026")}</p>

          <div className="prose prose-gray max-w-none space-y-8 text-gray-600 leading-relaxed">

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("1. Acceptance of Terms")}</h2>
              <p>{t("By accessing or using the Drone Soccer platform (\"Service\"), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Service.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("2. Accounts")}</h2>
              <p>{t("Student accounts are created upon application approval. You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account at")}{" "}<a href="mailto:info@dronesoccer.com" className="text-primary-blue hover:underline">info@dronesoccer.com</a>.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("3. Course Access & Payments")}</h2>
              <p>{t("Course access is granted either manually by an administrator or upon successful payment via Stripe. All payments are final. Refunds may be considered on a case-by-case basis within 7 days of purchase — contact us to request one.")}</p>
              <p className="mt-2">{t("Course content is for personal, non-commercial use only. You may not share, redistribute, or resell course materials.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("4. Acceptable Use")}</h2>
              <p>{t("You agree not to:")}</p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>{t("Share your account credentials with others")}</li>
                <li>{t("Attempt to access courses you have not purchased")}</li>
                <li>{t("Reproduce, distribute, or publicly display course content")}</li>
                <li>{t("Use the platform for any unlawful purpose")}</li>
                <li>{t("Interfere with or disrupt the platform's infrastructure")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("5. Intellectual Property")}</h2>
              <p>{t("All course content, videos, materials, and platform code are the property of Drone Soccer. You are granted a limited, non-exclusive, non-transferable license to access and view course content for personal educational purposes only.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("6. Shop & Products")}</h2>
              <p>{t("Products listed in the Shop are processed via Telegram order requests. Pricing, availability, and delivery terms are subject to change. Contact us for shipping information and order status.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("7. Disclaimers")}</h2>
              <p>{t("Drone Soccer activities involve physical risk. By enrolling in any program, you acknowledge and accept responsibility for any risks associated with drone sports activities. The platform is provided \"as is\" without warranties of any kind.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("8. Termination")}</h2>
              <p>{t("We reserve the right to suspend or terminate accounts that violate these Terms. Upon termination, your access to course content will be revoked.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("9. Changes to Terms")}</h2>
              <p>{t("We may update these Terms at any time. Continued use of the Service after changes constitutes acceptance of the updated Terms.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("10. Contact")}</h2>
              <p>{t("Questions about these Terms? Contact us at")}{" "}<a href="mailto:info@dronesoccer.com" className="text-primary-blue hover:underline">info@dronesoccer.com</a>.</p>
            </section>

          </div>

          <div className="mt-10 pt-6 border-t border-gray-100 flex gap-4 text-sm">
            <Link href="/privacy" className="text-primary-blue hover:underline">{t("Privacy Policy")}</Link>
            <Link href="/" className="text-gray-500 hover:text-gray-700">{"← "}{t("Back to Home")}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
