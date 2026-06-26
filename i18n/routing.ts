import { defineRouting } from "next-intl/routing";

export const locales = ["en", "mk", "fr", "es", "de", "el", "sq", "sr"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  mk: "Македонски",
  fr: "Français",
  es: "Español",
  de: "Deutsch",
  el: "Ελληνικά",
  sq: "Shqip",
  sr: "Srpski",
};

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "always",
});
