import Link from 'next/link';
import { getT } from '@/lib/i18n-server';

export async function generateMetadata() {
  const t = await getT();
  return { title: `${t("Privacy Policy")} | Drone Soccer`, description: t("How Drone Soccer collects, uses, and protects your personal information.") };
}

export default async function PrivacyPage() {
  const t = await getT();
  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-16">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <h1 className="font-orbitron text-3xl font-bold text-gray-900 mb-2">{t("Privacy Policy")}</h1>
          <p className="text-gray-400 text-sm mb-8">{t("Last updated: December 2026")}</p>

          <div className="prose prose-gray max-w-none space-y-8 text-gray-600 leading-relaxed">

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("1. Information We Collect")}</h2>
              <p>{t("When you submit an application or create an account on Drone Soccer, we collect the following personal information:")}</p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>{t("Full name, email address, phone number, Telegram handle")}</li>
                <li>{t("Age and experience level (for course placement)")}</li>
                <li>{t("For applicants under 18: the name and phone number of a parent or guardian, and their consent")}</li>
                <li>{t("Payment information (processed securely via Stripe — we do not store card details)")}</li>
                <li>{t("Course progress and video watch history")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("2. How We Use Your Information")}</h2>
              <p>{t("We use your information to:")}</p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>{t("Create and manage your student account")}</li>
                <li>{t("Process enrollment applications and course access")}</li>
                <li>{t("Send transactional emails (account credentials, notifications)")}</li>
                <li>{t("Track your learning progress within courses")}</li>
                <li>{t("Improve our platform and services")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("3. Data Storage & Security")}</h2>
              <p>{t("Your data is stored securely on our servers. Passwords are hashed using bcrypt and are never stored in plain text. Payment processing is handled entirely by Stripe and subject to their security standards (PCI DSS compliant).")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("4. Data Sharing")}</h2>
              <p>{t("We do not sell, trade, or rent your personal information to third parties. We may share data with:")}</p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li><strong>Stripe</strong>{" — "}{t("for payment processing")}</li>
                <li><strong>{t("Email providers")}</strong>{" — "}{t("for transactional notifications only")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("5. Cookies")}</h2>
              <p>{t("We use cookies only to keep you signed in (NextAuth.js) and to remember the language you choose. We do not use tracking or advertising cookies.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("6. Your Rights")}</h2>
              <p>{t("You have the right to:")}</p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>{t("Access and update your personal data via your Profile page")}</li>
                <li>{t("Request deletion of your account and associated data")}</li>
                <li>{t("Withdraw consent for communications at any time")}</li>
              </ul>
              <p className="mt-2">{t("To exercise these rights, contact us at")}{" "}<a href="mailto:info@dronesoccer.com" className="text-primary-blue hover:underline">info@dronesoccer.com</a>.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("7. Applicants Under 18")}</h2>
              <p>{t("If you are under 18, you can apply only with the consent of your parent or guardian. We use their name and phone number only to confirm the consent and to talk about the training. A parent or guardian can ask us at any time to show, correct or delete the data.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-3">{t("8. Contact")}</h2>
              <p>{t("If you have questions about this Privacy Policy, please contact us at")}{" "}<a href="mailto:info@dronesoccer.com" className="text-primary-blue hover:underline">info@dronesoccer.com</a>.</p>
            </section>

          </div>

          <div className="mt-10 pt-6 border-t border-gray-100 flex gap-4 text-sm">
            <Link href="/terms" className="text-primary-blue hover:underline">{t("Terms of Service")}</Link>
            <Link href="/" className="text-gray-500 hover:text-gray-700">{"← "}{t("Back to Home")}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
