'use client';

import { useEffect, useState } from 'react';
import type { NewsItem, Texts } from '@/lib/news';
import type { Locale } from '@/lib/i18n';

const LANGUAGES: { id: Locale; label: string }[] = [
  { id: 'uz', label: "O‘zbekcha" },
  { id: 'en', label: 'English' },
  { id: 'ru', label: 'Русский' },
];
const FIELD = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent';
const LABEL = 'block text-sm font-semibold text-gray-700 mb-2';

const emptyNews = (): NewsItem => ({ id: '', date: new Date().toISOString().slice(0, 10), title: {}, text: {} });
const anyLanguage = (texts: Texts) => texts.uz || texts.en || texts.ru || '';

/** The server's explanation of what went wrong. */
const problem = async (res: Response) => (await res.json().catch(() => null))?.error ?? 'Something went wrong. Try again.';

export default function NewsManagement() {
  const [news, setNews] = useState<NewsItem[] | null>(null);
  const [editing, setEditing] = useState<NewsItem | null>(null);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await fetch('/api/news');
      if (!res.ok) throw new Error();
      setNews(await res.json());
    } catch {
      setError('Failed to load the news');
    }
  };
  useEffect(() => { load(); }, []);

  const remove = async (item: NewsItem) => {
    if (!confirm(`Delete “${anyLanguage(item.title)}”?`)) return;
    setError('');
    const res = await fetch(`/api/news?id=${encodeURIComponent(item.id)}`, { method: 'DELETE' }).catch(() => null);
    if (!res?.ok) setError(res ? await problem(res) : 'No connection');
    load();
  };

  return (
    <div className="p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-orbitron text-3xl font-bold text-gray-900">News</h1>
          <p className="text-gray-500 mt-1">The newest is shown first</p>
        </div>
        <button
          onClick={() => setEditing(emptyNews())}
          className="px-6 py-3 bg-gradient-to-r from-primary-blue to-blue-700 text-white font-bold rounded-lg hover:opacity-90 transition-all shadow-lg"
        >
          + Add News
        </button>
      </div>

      {error && <p role="alert" className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg">{error}</p>}
      {!news && !error && <p className="text-gray-500">Loading...</p>}
      {news?.length === 0 && <p className="text-gray-500">No news yet.</p>}

      <div className="space-y-4">
        {news?.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow p-4 flex flex-wrap sm:flex-nowrap items-center gap-4">
            {item.image
              ? <img src={item.image} alt="" loading="lazy" className="w-28 h-20 object-cover rounded-lg flex-shrink-0" />
              : <div className="w-28 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-400 flex-shrink-0">No picture</div>}
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-400">
                {item.date}
                {item.onHome && <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-semibold">On the home page</span>}
              </p>
              <h2 className="font-bold text-gray-900">{anyLanguage(item.title)}</h2>
              <p className="text-sm text-gray-500 line-clamp-2">{anyLanguage(item.text)}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => setEditing(item)} className="px-4 py-2 bg-blue-50 text-primary-blue font-semibold rounded-lg hover:bg-blue-100 transition-all">Edit</button>
              <button onClick={() => remove(item)} className="px-4 py-2 bg-red-50 text-red-600 font-semibold rounded-lg hover:bg-red-100 transition-all">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <NewsForm item={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); setError(''); load(); }} />
      )}
    </div>
  );
}

function NewsForm({ item, onClose, onSaved }: { item: NewsItem; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState(item);
  const [language, setLanguage] = useState<Locale>('uz');
  const [busy, setBusy] = useState<'' | 'saving' | 'uploading'>('');
  const [error, setError] = useState('');
  const change = (fields: Partial<NewsItem>) => setForm((f) => ({ ...f, ...fields }));

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setBusy('uploading');
    setError('');
    const body = new FormData();
    body.set('image', file);
    const res = await fetch('/api/admin/news-image', { method: 'POST', body }).catch(() => null);
    if (res?.ok) change({ image: (await res.json()).image });
    else setError(res ? await problem(res) : 'No connection');
    setBusy('');
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy('saving');
    setError('');
    const res = await fetch('/api/news', {
      method: item.id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    }).catch(() => null);
    if (res?.ok) return onSaved();
    setError(res ? await problem(res) : 'No connection');
    setBusy('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div role="dialog" aria-modal="true" aria-labelledby="news-form-title" className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 id="news-form-title" className="font-orbitron text-2xl font-bold text-gray-900">{item.id ? 'Edit News' : 'Add News'}</h2>
        </div>

        <form onSubmit={save} className="p-6 space-y-5">
          <div>
            <div className="flex gap-2 mb-3">
              {LANGUAGES.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLanguage(id)}
                  aria-pressed={language === id}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${language === id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  {label}{form.title[id]?.trim() && form.text[id]?.trim() ? ' ✓' : ''}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500">One language is enough. Visitors of the other languages will see that text.</p>
          </div>

          <div>
            <label htmlFor="news-title" className={LABEL}>Title</label>
            <input
              id="news-title" type="text" maxLength={200} className={FIELD}
              value={form.title[language] ?? ''}
              onChange={(e) => change({ title: { ...form.title, [language]: e.target.value } })}
            />
          </div>
          <div>
            <label htmlFor="news-text" className={LABEL}>Text</label>
            <textarea
              id="news-text" rows={4} maxLength={2000} className={FIELD}
              value={form.text[language] ?? ''}
              onChange={(e) => change({ text: { ...form.text, [language]: e.target.value } })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="news-date" className={LABEL}>Date</label>
              <input id="news-date" type="date" required className={FIELD} value={form.date} onChange={(e) => change({ date: e.target.value })} />
            </div>
            <div>
              <label htmlFor="news-end" className={LABEL}>Last day (if several days)</label>
              <input id="news-end" type="date" min={form.date} className={FIELD} value={form.endDate ?? ''} onChange={(e) => change({ endDate: e.target.value || undefined })} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <input type="checkbox" className="w-4 h-4" checked={!!form.monthOnly} onChange={(e) => change({ monthOnly: e.target.checked })} />
            Show only the month and year
          </label>

          <div>
            <label htmlFor="news-link" className={LABEL}>Link (Instagram, Telegram, YouTube, article)</label>
            <input id="news-link" type="url" placeholder="https://" className={FIELD} value={form.link ?? ''} onChange={(e) => change({ link: e.target.value })} />
          </div>

          <div>
            <label htmlFor="news-image" className={LABEL}>Picture</label>
            <div className="flex items-center gap-4">
              {form.image && <img src={form.image} alt="" className="w-32 h-24 object-cover rounded-lg flex-shrink-0" />}
              <div className="min-w-0">
                <input id="news-image" type="file" accept="image/jpeg,image/png,image/webp" className="text-sm w-full" onChange={(e) => upload(e.target.files?.[0])} />
                {busy === 'uploading' && <p className="text-sm text-gray-500 mt-2">Uploading...</p>}
                {form.image && <button type="button" onClick={() => change({ image: undefined })} className="text-sm text-red-600 hover:underline mt-2">Remove the picture</button>}
              </div>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <input type="checkbox" className="w-4 h-4" checked={!!form.onHome} onChange={(e) => change({ onHome: e.target.checked })} />
            Show on the home page too
          </label>

          {error && <p role="alert" className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">{error}</p>}

          <div className="flex gap-4 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all">Cancel</button>
            <button type="submit" disabled={!!busy} className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-blue to-blue-700 text-white font-semibold rounded-lg hover:opacity-90 transition-all disabled:opacity-50">
              {busy === 'saving' ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
