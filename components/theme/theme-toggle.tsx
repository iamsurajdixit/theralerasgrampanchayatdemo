"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { readTheme, setTheme, subscribeTheme } from "@/lib/theme";
import { cn } from "@/lib/utils/cn";

/**
 * Day / Night switch. The knob position and icon colours come from the
 * `data-theme` attribute in CSS, so the switch looks right on first paint;
 * React only needs the value for `aria-checked` (null while hydrating).
 *
 * `compact` renders a 44px icon button for small headers.
 */
export function ThemeToggle({
  label,
  compact = false,
  className,
}: {
  /** Accessible name of the switch, e.g. "Night theme". */
  label: string;
  compact?: boolean;
  className?: string;
}) {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => null);
  const isDark = theme === "dark";
  const toggle = () => setTheme(readTheme() === "dark" ? "light" : "dark");

  if (compact) {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={label}
        title={label}
        onClick={toggle}
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-[var(--radius-control)] border border-line bg-card text-ink transition-colors hover:border-brand-300 hover:bg-brand-50 active:scale-95",
          className,
        )}
      >
        <Sun aria-hidden="true" className="size-5 text-[#b7791f] dark:hidden" />
        <Moon aria-hidden="true" className="hidden size-5 text-brand-700 dark:block" />
      </button>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      onClick={toggle}
      className={cn("group grid min-h-11 shrink-0 place-items-center rounded-full px-0.5", className)}
    >
      <span
        aria-hidden="true"
        className="relative flex h-8 w-[3.5rem] items-center justify-between rounded-full border border-line-strong bg-subtle px-[0.4rem] transition-colors group-hover:border-brand-300"
      >
        <span className="theme-knob absolute left-[3px] size-6 rounded-full bg-card shadow-[0_1px_3px_rgb(0_0_0/0.2)] dark:bg-primary" />
        <Sun className="theme-sun relative size-4" />
        <Moon className="theme-moon relative size-4" />
      </span>
    </button>
  );
}
