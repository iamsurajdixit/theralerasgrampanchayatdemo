import type { Dictionary } from "@/lib/i18n/dictionaries";

export type NavKey = keyof Dictionary["nav"];

/** Main public navigation, in display order. */
export const mainNav: { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "schemes", href: "/schemes" },
  { key: "notices", href: "/notices" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
];

/** Whether a nav item should be highlighted for the current (locale-less) path. */
export function isActivePath(current: string, href: string): boolean {
  if (href === "/") return current === "/";
  return current === href || current.startsWith(`${href}/`);
}
