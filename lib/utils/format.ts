import { localeTags, type Locale } from "@/lib/i18n/config";

/**
 * Formats an ISO date (YYYY-MM-DD) for display.
 * Parsing as UTC keeps the output identical on the server and in the browser.
 */
export function formatDate(iso: string, lang: Locale, style: "long" | "short" = "long"): string {
  const date = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  return new Intl.DateTimeFormat(localeTags[lang], {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatNumber(value: number, lang: Locale): string {
  return new Intl.NumberFormat(localeTags[lang]).format(value);
}

/** Human-readable file size, e.g. "1.2 MB". */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
