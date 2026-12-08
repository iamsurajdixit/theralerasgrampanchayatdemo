"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronRight, Info, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Icon, type IconName } from "@/components/ui/icon";
import { localePath, stripLocale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/i18n-provider";
import { isActivePath, mainNav } from "@/lib/navigation";
import { cn } from "@/lib/utils/cn";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

export interface QuickServiceLink {
  slug: string;
  label: string;
  icon: IconName;
}

export function SiteHeader({ quickServices }: { quickServices: QuickServiceLink[] }) {
  const { lang, dict } = useI18n();
  const currentPath = stripLocale(usePathname());
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // The menu is open only for the page it was opened on, so any navigation
  // (link, back button, language switch) closes it without an effect.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const menuOpen = openOnPath === currentPath;
  const closeMenu = () => setOpenOnPath(null);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOnPath(null);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      {/* Prototype notice: scrolls away, the header below stays. */}
      <div className="border-b border-line bg-subtle print:hidden">
        <p className="mx-auto flex w-full max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-sm font-medium text-ink-muted sm:px-6 lg:px-8">
          <Info aria-hidden="true" className="size-4 shrink-0 text-notice-700" />
          {dict.layout.prototypeShort}
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-[var(--header-bg)] backdrop-blur-md backdrop-saturate-150 print:static print:hidden">
        <div className="mx-auto flex h-[4.25rem] w-full max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:h-[4.75rem] lg:px-8">
          <Logo lang={lang} dict={dict} onNavigate={closeMenu} />

          {/* Desktop navigation */}
          <nav aria-label={dict.layout.mainNav} className="ml-auto hidden lg:block">
            <ul className="flex items-center">
              {mainNav.map((item) => {
                const active = isActivePath(currentPath, item.href);
                return (
                  <li key={item.key}>
                    <Link
                      href={localePath(lang, item.href)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex min-h-11 items-center rounded-lg px-2 text-[0.92rem] font-semibold whitespace-nowrap transition-colors xl:px-3.5 xl:text-base",
                        "after:absolute after:inset-x-2 after:-bottom-[0.2rem] after:h-[3px] after:origin-center after:rounded-full after:bg-primary after:transition-transform after:duration-300 after:ease-out xl:after:inset-x-3.5",
                        active
                          ? "text-brand-800 after:scale-x-100"
                          : "text-ink-muted after:scale-x-0 hover:bg-brand-50 hover:text-brand-800",
                      )}
                    >
                      {dict.navShort[item.key]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 lg:ml-3">
            <LanguageSwitcher />
            <ThemeToggle label={dict.layout.nightTheme} compact className="sm:max-lg:hidden xl:hidden" />
            <ThemeToggle label={dict.layout.nightTheme} className="hidden sm:max-lg:grid xl:grid" />
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-line-strong bg-card px-2.5 font-semibold text-ink transition-colors hover:border-brand-300 hover:bg-brand-50 active:scale-95 min-[400px]:px-3.5 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls={panelId}
              onClick={() => setOpenOnPath(menuOpen ? null : currentPath)}
            >
              {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
              <span className="hidden min-[400px]:inline" aria-hidden="true">
                {dict.layout.menu}
              </span>
              <span className="sr-only">{menuOpen ? dict.layout.closeMenu : dict.layout.openMenu}</span>
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={closeMenu}
            className="drawer-backdrop absolute inset-x-0 top-full h-dvh cursor-default bg-[var(--backdrop)] lg:hidden"
          />
        )}
        <div
          id={panelId}
          hidden={!menuOpen}
          className="menu-panel absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] overflow-y-auto overscroll-contain border-b border-line bg-page shadow-[var(--shadow-raised)] lg:hidden"
        >
          <nav aria-label={dict.layout.mainNav} className="mx-auto w-full max-w-7xl px-4 pt-3 pb-5 sm:px-6">
            <ul className="space-y-1">
              {mainNav.map((item) => {
                const active = isActivePath(currentPath, item.href);
                return (
                  <li key={item.key}>
                    <Link
                      href={localePath(lang, item.href)}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-13 items-center justify-between gap-3 rounded-[var(--radius-control)] px-3.5 text-lg font-semibold transition-colors",
                        active
                          ? "bg-brand-50 text-brand-800 ring-1 ring-brand-200"
                          : "text-ink hover:bg-subtle",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={cn("h-6 w-1 rounded-full", active ? "bg-primary" : "bg-transparent")}
                        />
                        {dict.nav[item.key]}
                      </span>
                      <ChevronRight aria-hidden="true" className="size-5 text-ink-soft" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 mb-2.5 px-1 text-[0.95rem] font-bold text-ink-soft">{dict.layout.importantServices}</p>
            <ul className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
              {quickServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={localePath(lang, `/services/${service.slug}`)}
                    onClick={closeMenu}
                    className="flex min-h-14 items-center gap-2.5 rounded-[var(--radius-control)] border border-line bg-card px-3 py-2 font-semibold text-ink transition-colors hover:border-brand-300 hover:bg-brand-50"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                      <Icon name={service.icon} className="size-5" />
                    </span>
                    <span className="leading-snug">{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
