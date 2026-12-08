import type { Metadata } from "next";
import { defaultLocale, localePath, locales, type Locale } from "@/lib/i18n/config";

/** Builds page metadata with canonical and hreflang alternates for both languages. */
export function pageMetadata({
  lang,
  path,
  title,
  description,
}: {
  lang: Locale;
  path: string;
  title?: string;
  description: string;
}): Metadata {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((locale) => [locale, localePath(locale, path)]),
  );
  languages["x-default"] = localePath(defaultLocale, path);

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: localePath(lang, path), languages },
    openGraph: {
      ...(title ? { title } : {}),
      description,
      url: localePath(lang, path),
      locale: lang === "mr" ? "mr_IN" : "en_IN",
      type: "website",
    },
  };
}
