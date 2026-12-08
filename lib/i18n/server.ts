import { lang as langParam } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import { getDictionary } from "./dictionaries";

/**
 * Reads the active language from the `[lang]` root segment.
 * Server Components can call this anywhere without prop drilling.
 */
export async function getLocale(): Promise<Locale> {
  const value = await langParam();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getI18n() {
  const lang = await getLocale();
  return { lang, dict: getDictionary(lang) };
}
