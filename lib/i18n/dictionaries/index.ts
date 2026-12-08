import type { Locale } from "../config";
import { en, type Dictionary } from "./en";
import { mr } from "./mr";

const dictionaries: Record<Locale, Dictionary> = { mr, en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

/** Replaces {placeholders} in a dictionary string. */
export function interpolate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export type { Dictionary };
