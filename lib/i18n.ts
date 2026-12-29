// Texts are written in English in the code; locales/uz.json and locales/ru.json map each one to its translation.
// A text without a translation is shown in English.
export const LOCALES = ["en", "uz", "ru"] as const;
export type Locale = (typeof LOCALES)[number];
export type Dictionary = Record<string, string>;
export type Translate = (text: string, values?: Record<string, string | number>) => string;

export const LOCALE_COOKIE = "lang";

export const toLocale = (value: string | undefined): Locale =>
  LOCALES.find((l) => l === value) ?? "en";

/** t("Open {name}", { name: "Parvoz" }) */
export const translator = (dictionary: Dictionary): Translate => (text, values) =>
  (dictionary[text] ?? text).replace(/\{(\w+)\}/g, (match, key) => String(values?.[key] ?? match));
