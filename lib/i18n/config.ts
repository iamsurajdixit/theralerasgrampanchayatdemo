/**
 * Central language configuration.
 *
 * Marathi is the default language and is served from un-prefixed URLs
 * (e.g. /services). English is served from /en/... (e.g. /en/services).
 * `proxy.ts` rewrites un-prefixed requests to the internal /mr/... routes.
 */
export const locales = ["mr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "mr";

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** BCP 47 tags used for the <html lang> attribute and Intl formatting. */
export const localeTags: Record<Locale, string> = {
  mr: "mr-IN",
  en: "en-IN",
};

export const localeNames: Record<Locale, string> = {
  mr: "मराठी",
  en: "English",
};

/** A piece of content available in every supported language. */
export type Localized = Record<Locale, string>;

export function pick(value: Localized, lang: Locale): string {
  return value[lang];
}

/** Builds the public URL for a path in the given language. */
export function localePath(lang: Locale, path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLocale) return normalized;
  return normalized === "/" ? `/${lang}` : `/${lang}${normalized}`;
}

/** Removes a language prefix (if any) from a browser pathname. */
export function stripLocale(pathname: string): string {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname || "/";
}
