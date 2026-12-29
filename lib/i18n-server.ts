import { cookies } from "next/headers";
import ru from "@/locales/ru.json";
import uz from "@/locales/uz.json";
import { Dictionary, Locale, LOCALE_COOKIE, toLocale, translator } from "./i18n";

const dictionaries: Record<Locale, Dictionary> = { en: {}, uz, ru };

export async function getI18n() {
  const locale = toLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  return { locale, dictionary: dictionaries[locale] };
}

/** For server components; client components use useT() from components/I18n. */
export const getT = async () => translator((await getI18n()).dictionary);
