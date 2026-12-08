/** Site-wide constants. Override the URL with NEXT_PUBLIC_SITE_URL when deploying. */
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://raleras-gram-panchayat.vercel.app",
  copyrightYear: 2026,
  /** Official village logo (web-sized copy of the original artwork). */
  logo: "/images/branding/raleras-gram-panchayat-logo.png",
} as const;

/**
 * Single source of truth for the village name and location.
 * The official Marathi spelling is राळेरास (with ळ and a long ा in the last
 * syllable). Dictionaries and mock data build their text from these values,
 * so a future correction only has to be made here.
 */
export const village = {
  name: { mr: "राळेरास", en: "Raleras" },
  district: { mr: "सोलापूर", en: "Solapur" },
  state: { mr: "महाराष्ट्र", en: "Maharashtra" },
} as const;

/** Public routes shared by navigation, the sitemap and metadata. */
export const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/schemes",
  "/notices",
  "/gallery",
  "/contact",
] as const;
