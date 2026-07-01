import fr from "@/locales/fr.json";
import en from "@/locales/en.json";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

const dictionaries = { fr, en } satisfies Record<Locale, typeof fr>;

export type Dictionary = typeof fr;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path.startsWith("/") ? path.slice(1) : path;
  return `/${locale}${clean ? `/${clean}` : "/"}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "fr" ? "en" : "fr";
}

// Simple {placeholder} interpolation, e.g. t("home.admissionBannerTitle", { year: "2025-2026" })
export function interpolate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const value = vars[key];
    return value !== undefined ? String(value) : match;
  });
}

export function formatFcfa(amount: number, locale: Locale): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(amount);
  return `${formatted} FCFA`;
}

export function formatFeeRange(min: number, max: number, locale: Locale): string {
  if (min === max) return formatFcfa(min, locale);
  return `${formatFcfa(min, locale)} – ${formatFcfa(max, locale)}`;
}
