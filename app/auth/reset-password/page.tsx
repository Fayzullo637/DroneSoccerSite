'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useT } from '@/components/I18n';

function ResetPasswordForm() {
  const t = useT();
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!token) setError(t("Invalid or missing reset link."));
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError(t("Password must be at least 6 characters.")); return; }
    if (password !== confirm) { setError(t("Passwords do not match.")); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(t(data.error || "Failed to reset password.")); return; }
      setDone(true);
      setTimeout(() => router.push('/auth/login'), 2500);
    } catch {
      setError(t("Something went wrong. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8">
      {done ? (
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
          </div>
          <h2 className="font-orbitron text-xl font-bold text-gray-900 mb-2">{t("Password updated!")}</h2>
          <p className="text-gray-600 text-sm">{t("Redirecting to login...")}</p>
        </div>
      ) : (
        <>
          <h2 className="font-orbitron text-2xl font-bold text-gray-900 mb-6">{t("Set New Password")}</h2>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{t("New Password")}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                placeholder={t("Min. 6 characters")}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">{t("Confirm Password")}</label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !token}
              className="w-full bg-primary-blue text-white font-bold py-3 rounded-lg hover:opacity-90 transition-all disabled:opacity-50"
            >
              {loading ? t("Saving...") : t("Set New Password")}
            </button>
          </form>

          <div className="mt-6 text-center text-sm">
            <Link href="/auth/login" className="text-primary-blue font-semibold hover:underline">
              {"← "}{t("Back to login")}
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default function ResetPassword() {
  const t = useT();
  return (
    <div className="min-h-screen bg-[#081B45] bg-[linear-gradient(rgb(8_27_69/0.72),rgb(8_27_69/0.9)),url('/photos/arena-team.jpg')] bg-cover bg-center flex items-center justify-center px-4 pt-20 pb-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <img src="/icons/logo.svg" alt="Drone Soccer" className="w-16 h-auto" />
          </div>
          <h1 className="font-orbitron text-4xl font-bold text-white mb-2">{t("New Password")}</h1>
          <p className="text-white/70">{t("Choose a strong password")}</p>
        </div>
        <Suspense fallback={<div className="bg-white rounded-2xl p-8 text-center text-gray-500">{t("Loading...")}</div>}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}
