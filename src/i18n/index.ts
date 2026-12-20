import { createI18n } from "vue-i18n";

import de from "@/i18n/locales/de.json";
import en from "@/i18n/locales/en.json";

export type MessageSchema = typeof en;

export const locales = ["en", "de"] as const;

export type Locale = (typeof locales)[number];

export const fallbackLocale: Locale = "en";

export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}

// `?lang=de` in the address wins, so a project can link to the page in its own language; else the browser's language.
function detectLocale(): Locale {
  const requested = new URLSearchParams(location.search).get("lang");
  if (isLocale(requested)) {
    return requested;
  }
  const preferred = navigator.languages.map((language) => language.split("-")[0]);
  return preferred.find(isLocale) ?? fallbackLocale;
}

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale,
  messages: { en, de },
});

declare module "vue-i18n" {
  export interface DefineLocaleMessage extends MessageSchema {}
}
