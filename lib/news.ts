import { LOCALES, Locale } from "./i18n";
import { stripDangerousKeys } from "./fileRateLimit";
import { dataPath, readJson, withLock, writeData } from "./store";

/** Edited in the admin panel; data/news.json is what the site starts with. */
const NEWS_FILE = dataPath("news.json");

/** One text in up to three languages. A missing language is shown in another one. */
export type Texts = Partial<Record<Locale, string>>;

export interface NewsItem {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  endDate?: string;
  /** Show "July 2026" instead of the exact day */
  monthOnly?: boolean;
  title: Texts;
  text: Texts;
  link?: string;
  image?: string;
  /** A video on this site; the picture is shown until it is played */
  video?: string;
  onHome?: boolean;
}

/** Newest first. */
export async function getNews(): Promise<NewsItem[]> {
  const news = stripDangerousKeys(await readJson(NEWS_FILE, [])) as NewsItem[];
  return news.sort((a, b) => b.date.localeCompare(a.date));
}

/** Change the list; returning null from `change` leaves the file alone. */
export function updateNews<T>(change: (news: NewsItem[]) => { news: NewsItem[]; result: T } | null): Promise<T | null> {
  return withLock(NEWS_FILE, async () => {
    const changed = change(await getNews());
    if (!changed) return null;
    await writeData(NEWS_FILE, changed.news);
    return changed.result;
  });
}

export const inLanguage = (texts: Texts, locale: Locale): string =>
  texts[locale] || texts.en || texts.uz || texts.ru || "";

const MONTHS: Record<Locale, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
};
const RU_MONTHS = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];

/** "8 July 2026", "28–30 April 2026", "October 2026" in the visitor's language. */
export function newsDate(item: Pick<NewsItem, "date" | "endDate" | "monthOnly">, locale: Locale): string {
  const [year, month, day] = item.date.split("-").map(Number);
  const name = MONTHS[locale][month - 1];
  if (item.monthOnly) {
    if (locale === "uz") return `${year}-yil ${name}`;
    return `${locale === "ru" ? RU_MONTHS[month - 1] : name} ${year}`;
  }
  let days = String(day);
  if (item.endDate && item.endDate !== item.date) {
    if (item.endDate.slice(0, 7) !== item.date.slice(0, 7))
      return `${newsDate({ date: item.date }, locale)} – ${newsDate({ date: item.endDate }, locale)}`;
    days += `–${Number(item.endDate.slice(8))}`;
  }
  return locale === "uz" ? `${year}-yil ${days}-${name}` : `${days} ${name} ${year}`;
}

/** What the link does: a video is watched, a channel opened, the rest read. */
export function linkKind(link: string): "Watch" | "Open" | "Read" {
  if (/^https:\/\/([\w-]+\.)?(instagram\.com|youtube\.com|youtu\.be)\//.test(link)) return "Watch";
  return /^https:\/\/t\.me\/[\w+]+\/?$/.test(link) ? "Open" : "Read";
}

const isDate = (value: unknown): value is string =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().startsWith(value);

function cleanTexts(value: unknown, max: number): Texts | null {
  if (!value || typeof value !== "object") return null;
  const texts: Texts = {};
  for (const locale of LOCALES) {
    const text = (value as Record<string, unknown>)[locale];
    if (text === undefined) continue;
    if (typeof text !== "string" || text.length > max) return null;
    if (text.trim()) texts[locale] = text.trim();
  }
  return Object.keys(texts).length ? texts : null;
}

/** Checks what the admin sent and keeps only the known fields. */
export function parseNews(body: unknown): { item: Omit<NewsItem, "id"> } | { error: string } {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { error: "Invalid news" };
  const b = body as Record<string, unknown>;
  const title = cleanTexts(b.title, 200);
  if (!title) return { error: "Write the title in at least one language (max 200 characters)" };
  const text = cleanTexts(b.text, 2000);
  if (!text) return { error: "Write the text in at least one language (max 2000 characters)" };
  if (!isDate(b.date)) return { error: "Choose the date" };
  if (b.endDate && (!isDate(b.endDate) || b.endDate < b.date)) return { error: "The last day cannot be before the first" };
  const link = typeof b.link === "string" ? b.link.trim() : "";
  if (link && (link.length > 500 || !/^https?:\/\/[^\s/]+\.[^\s]+$/.test(link))) return { error: "The link must start with https://" };
  const image = typeof b.image === "string" ? b.image.trim() : "";
  if (image && (image.length > 500 || !/^(\/[^/\\\s]|https:\/\/[^\s/])[^\s]*$/.test(image))) return { error: "Wrong picture address" };
  const video = typeof b.video === "string" ? b.video.trim() : "";
  if (video && (video.length > 500 || !/^\/[^/\\\s]\S*\.mp4$/.test(video))) return { error: "Wrong video address" };
  return {
    item: {
      date: b.date,
      ...(b.endDate && b.endDate !== b.date ? { endDate: b.endDate as string } : {}),
      ...(b.monthOnly === true ? { monthOnly: true } : {}),
      title,
      text,
      ...(link ? { link } : {}),
      ...(image ? { image } : {}),
      ...(video ? { video } : {}),
      ...(b.onHome === true ? { onHome: true } : {}),
    },
  };
}
