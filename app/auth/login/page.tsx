'use client';

import { useState, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useT } from '@/components/I18n';

function LoginForm() {
  const t = useT();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/lessons';
  const verified = searchParams.get('verified');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await signIn('credentials', { email, password, redirect: false });
      if (result?.error) {
        setError(t("Invalid email or password."));
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setError(t("An error occurred. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8">
      <h2 className="font-orbitron text-2xl font-bold text-gray-900 mb-6">{t("Sign In")}</h2>

      {verified === 'true' && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-semibold">
          {t("✓ Email confirmed! You can now log in.")}
        </div>
      )}
      {verified === 'invalid' && (
        <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700 text-sm">
          {t("This verification link is invalid or has already been used.")}
        </div>
      )}
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">{t("Email")}</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
            placeholder={t("Enter your email")}
          />
        </div>
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-gray-700">{t("Password")}</label>
            <Link href="/auth/forgot-password" className="text-xs text-primary-blue hover:underline">
              {t("Forgot password?")}
            </Link>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-blue text-white font-bold py-3 rounded-lg hover:opacity-90 transition-all disabled:opacity-50"
        >
          {loading ? t("Signing in...") : t("Sign In")}
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
        <p>{t("Don't have an account?")}{' '}
          <Link href="/apply" className="text-primary-blue font-semibold hover:underline">
            {t("Apply for a course")}
          </Link>
        </p>
        <p className="mt-2 text-xs text-gray-400">
          {t("Your login credentials were sent to your email after submitting your application.")}
        </p>
      </div>
    </div>
  );
}

export default function StudentLogin() {
  const t = useT();
  return (
    <div className="min-h-screen bg-[#081B45] bg-[linear-gradient(rgb(8_27_69/0.72),rgb(8_27_69/0.9)),url('/photos/arena-team.jpg')] bg-cover bg-center flex items-center justify-center px-4 pt-20 pb-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-block bg-white rounded-lg px-5 py-3 mb-6">
            <img src="/icons/logo.svg" alt="Drone Soccer" className="w-28 h-auto" />
          </div>
          <h1 className="font-orbitron text-4xl font-bold text-white mb-2">{t("Student Portal")}</h1>
          <p className="text-white/70">{t("Access your video lessons")}</p>
        </div>

        <Suspense fallback={
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center text-gray-500">
            {t("Loading...")}
          </div>
        }>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
