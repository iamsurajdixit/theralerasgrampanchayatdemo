"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ExternalLink, LogOut, Menu, ShieldOff, UserRound, X } from "lucide-react";
import { LogoMark } from "@/components/layout/logo-mark";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { village } from "@/lib/site";
import { cn } from "@/lib/utils/cn";
import { useAdmin } from "./admin-data-provider";
import { adminNav } from "./admin-nav";

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, update } = useAdmin();
  const drawerId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // The drawer belongs to the page it was opened on, so navigating closes it.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const drawerOpen = openOnPath === pathname;
  const closeDrawer = () => setOpenOnPath(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOnPath(null);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const signOut = () => {
    update("demoSignedIn", () => false);
    router.push("/admin/login");
  };

  const nav = (
    <nav aria-label="Admin navigation">
      <p className="mb-2 px-3 text-xs font-bold tracking-wide text-ink-soft">MANAGE</p>
      <ul className="space-y-1">
        {adminNav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={closeDrawer}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-[var(--radius-control)] px-3 font-semibold transition-colors",
                  active
                    ? "bg-brand-50 text-brand-800 ring-1 ring-brand-200"
                    : "text-ink-muted hover:bg-subtle hover:text-ink",
                )}
              >
                <Icon aria-hidden="true" className={cn("size-5 shrink-0", active && "text-brand-700")} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  const brand = (
    <Link href="/admin/dashboard" className="flex min-h-11 items-center gap-3 rounded-[var(--radius-control)]" onClick={closeDrawer}>
      <LogoMark className="size-12" />
      <span className="leading-snug">
        <span className="block font-extrabold">{village.name.en} GP</span>
        <span lang="mr" className="block text-sm text-ink-soft">
          {village.name.mr} ग्रामपंचायत
        </span>
      </span>
    </Link>
  );

  const publicLink = (
    <Link
      href="/"
      className="flex min-h-11 items-center gap-3 rounded-[var(--radius-control)] px-3 font-semibold text-ink-muted hover:bg-subtle hover:text-ink"
    >
      <ExternalLink aria-hidden="true" className="size-5" />
      View public website
    </Link>
  );

  return (
    <div className="min-h-dvh lg:pl-68">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-68 flex-col border-r border-line bg-card lg:flex">
        <div className="flex h-[4.25rem] items-center border-b border-line px-4">{brand}</div>
        <div className="flex-1 overflow-y-auto p-3 pt-5">{nav}</div>
        <div className="border-t border-line p-3">{publicLink}</div>
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            className="drawer-backdrop absolute inset-0 bg-[var(--backdrop)]"
            onClick={closeDrawer}
          />
          <div
            id={drawerId}
            role="dialog"
            aria-modal="true"
            aria-label="Admin menu"
            className="drawer-panel absolute inset-y-0 left-0 flex w-76 max-w-[85vw] flex-col bg-card shadow-[var(--shadow-raised)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
              {brand}
              <button
                type="button"
                onClick={closeDrawer}
                className="grid size-11 shrink-0 place-items-center rounded-[var(--radius-control)] hover:bg-subtle"
                aria-label="Close menu"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 pt-5">{nav}</div>
            <div className="border-t border-line p-3">{publicLink}</div>
          </div>
        </div>
      )}

      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-line bg-[var(--header-bg)] backdrop-blur-md">
        <div className="flex h-[4.25rem] items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpenOnPath(pathname)}
              aria-expanded={drawerOpen}
              aria-controls={drawerId}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-line-strong bg-card px-3 font-semibold hover:bg-subtle lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
              <span className="hidden min-[400px]:inline">Menu</span>
              <span className="sr-only min-[400px]:hidden">Open menu</span>
            </button>
            <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-notice-200 bg-notice-50 px-3 py-1 text-sm font-semibold text-notice-700">
              <ShieldOff aria-hidden="true" className="size-4 shrink-0" />
              <span className="hidden truncate sm:inline">Demo mode — no real authentication</span>
              <span className="sm:hidden">Demo</span>
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="hidden items-center gap-2 text-sm text-ink-muted md:flex">
              <UserRound aria-hidden="true" className="size-4" />
              {profile.name}
            </span>
            <ThemeToggle label="Night theme" />
            <button
              type="button"
              onClick={signOut}
              aria-label="Exit demo"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[var(--radius-control)] px-3 font-semibold text-ink-muted hover:bg-subtle hover:text-ink"
            >
              <LogOut aria-hidden="true" className="size-5" />
              <span className="hidden sm:inline">Exit demo</span>
            </button>
          </div>
        </div>
      </header>

      <main id="admin-content" className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}
