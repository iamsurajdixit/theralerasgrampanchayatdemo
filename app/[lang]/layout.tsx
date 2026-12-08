import type { Metadata, Viewport } from "next";
import "../globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeScript } from "@/components/theme/theme-script";
import { ToastProvider } from "@/components/ui/toast";
import { fontVariables } from "@/lib/fonts";
import { localeTags, locales, pick } from "@/lib/i18n/config";
import { I18nProvider } from "@/lib/i18n/i18n-provider";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { getServices } from "@/lib/repositories";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { lang, dict } = await getI18n();
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: dict.home.metaTitle, template: `%s | ${dict.common.siteName}` },
    applicationName: dict.common.siteName,
    ...pageMetadata({ lang, path: "/", description: dict.home.metaDescription }),
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#11111b" },
  ],
};

export default async function PublicRootLayout({ children }: LayoutProps<"/[lang]">) {
  const { lang, dict } = await getI18n();
  const services = await getServices();
  const quickServices = services
    .filter((service) => service.featured)
    .map((service) => ({ slug: service.slug, icon: service.icon, label: pick(service.title, lang) }));

  return (
    // suppressHydrationWarning: the theme script sets data-theme / data-motion on <html> before hydration.
    <html lang={localeTags[lang]} className={fontVariables} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col bg-page font-sans text-ink antialiased">
        <ThemeScript />
        <I18nProvider lang={lang} dict={dict}>
          <ToastProvider closeLabel={dict.common.close}>
            <a
              href="#main-content"
              className="sr-only z-50 rounded-[var(--radius-control)] bg-primary px-4 py-3 font-semibold text-on-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              {dict.layout.skipToContent}
            </a>
            <SiteHeader quickServices={quickServices} />
            <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <SiteFooter />
          </ToastProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
