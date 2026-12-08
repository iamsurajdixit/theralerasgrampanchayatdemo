import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils/cn";
import { LogoMark } from "./logo-mark";

/**
 * Brand lock-up. Phones show the
 * village name over "Gram Panchayat"; larger screens the full name over the district.
 */
export function Logo({
  lang,
  dict,
  inverted = false,
  onNavigate,
}: {
  lang: Locale;
  dict: Dictionary;
  inverted?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={localePath(lang, "/")}
      onClick={onNavigate}
      className="group flex min-h-11 min-w-0 items-center gap-2.5 rounded-[var(--radius-control)] sm:gap-3"
      aria-label={`${dict.common.siteName} — ${dict.nav.home}`}
    >
      <LogoMark priority={!inverted} className={cn("transition-transform duration-300 group-hover:scale-[1.04]", inverted ? "size-16 sm:size-20" : "size-12 sm:size-14")} />
      <span className="flex min-w-0 flex-col leading-snug">
        <span className={cn("truncate text-lg font-extrabold sm:text-xl", inverted ? "text-white" : "text-ink")}>
          <span className="sm:hidden">{dict.common.siteShort}</span>
          <span className="hidden sm:inline">{dict.common.siteName}</span>
        </span>
        <span className={cn("truncate text-[0.8rem] font-medium sm:text-sm", inverted ? "text-on-deep-muted" : "text-ink-soft")}>
          <span className="sm:hidden">{dict.common.gramPanchayat}</span>
          <span className="hidden sm:inline">{dict.common.location}</span>
        </span>
      </span>
    </Link>
  );
}
