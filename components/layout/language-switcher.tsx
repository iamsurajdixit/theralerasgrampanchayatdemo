"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { localeNames, localePath, locales, stripLocale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/i18n-provider";
import { cn } from "@/lib/utils/cn";

/**
 * Marathi / English switch that keeps the visitor on the same page.
 * Phones get one clear link to the other language; larger screens a
 * segmented control showing both.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, dict } = useI18n();
  const path = stripLocale(usePathname());
  const other = locales.find((locale) => locale !== lang) ?? lang;

  return (
    <nav aria-label={dict.layout.languageLabel} className={cn("flex items-center", className)}>
      {/* Phones and the 1024–1279px desktop range (where the nav is tight): one link */}
      <Link
        href={localePath(other, path)}
        hrefLang={other}
        lang={other}
        prefetch={false}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-line bg-card px-2.5 text-[0.95rem] font-semibold text-ink transition-colors hover:border-brand-300 hover:bg-brand-50 sm:max-lg:hidden xl:hidden"
      >
        <Languages aria-hidden="true" className="size-4 text-brand-700" />
        {other === "en" ? "EN" : localeNames[other]}
        <span className="sr-only">({localeNames[other]})</span>
      </Link>

      {/* Larger screens: both languages */}
      <ul className="hidden rounded-full border border-line bg-subtle p-0.5 sm:max-lg:flex xl:flex">
        {locales.map((locale) => {
          const active = locale === lang;
          return (
            <li key={locale}>
              <Link
                href={localePath(locale, path)}
                hrefLang={locale}
                lang={locale}
                prefetch={false}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-full px-3.5 text-[0.95rem] font-semibold transition-colors",
                  active ? "bg-primary text-on-primary shadow-sm" : "text-ink-muted hover:bg-card hover:text-brand-800",
                )}
              >
                {localeNames[locale]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
