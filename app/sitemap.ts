import type { MetadataRoute } from "next";
import { defaultLocale, localePath, locales } from "@/lib/i18n/config";
import { getPublishedNotices, getServices } from "@/lib/repositories";
import { publicRoutes, siteConfig } from "@/lib/site";

/** Lists every public page in both languages, with hreflang alternates. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, notices] = await Promise.all([getServices(), getPublishedNotices()]);
  const paths: string[] = [
    ...publicRoutes,
    ...services.map((service) => `/services/${service.slug}`),
    ...notices.map((notice) => `/notices/${notice.id}`),
  ];

  const absolute = (path: string) => new URL(path, siteConfig.url).toString();

  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: absolute(localePath(lang, path)),
      changeFrequency: path.startsWith("/notices") ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : path === "/services" ? 0.9 : 0.7,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((locale) => [locale, absolute(localePath(locale, path))])),
          "x-default": absolute(localePath(defaultLocale, path)),
        },
      },
    })),
  );
}
