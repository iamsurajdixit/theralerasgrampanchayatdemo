import { Mukta, Noto_Sans } from "next/font/google";

/**
 * Mukta covers Devanagari (Marathi) and Latin with consistent proportions.
 * It is used for body text, navigation, buttons and all Marathi headings
 * (700/800 for headings, 400/500 for body, 600 for navigation and buttons).
 * Both fonts are self-hosted by Next.js at build time.
 */
export const mukta = Mukta({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-mukta",
  // Not preloaded: preloading every weight × subset (10 files) costs villagers
  // mobile data for faces a page may never use. The browser fetches only the
  // faces it renders; fallback metrics keep layout shift minimal.
  preload: false,
});

/**
 * Noto Sans is used only for English headings (see `:lang(en)` in
 * globals.css), so only the bold Latin weights are loaded.
 */
export const notoSans = Noto_Sans({
  weight: ["700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans",
  preload: false,
});

export const fontVariables = `${mukta.variable} ${notoSans.variable}`;
