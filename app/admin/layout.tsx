import type { Metadata, Viewport } from "next";
import "../globals.css";
import { AdminDataProvider } from "@/components/admin/admin-data-provider";
import { ThemeScript } from "@/components/theme/theme-script";
import { ToastProvider } from "@/components/ui/toast";
import { fontVariables } from "@/lib/fonts";
import { getAdminSeedData } from "@/lib/repositories";
import { siteConfig, village } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Gramsevak Admin (Demo)", template: "%s | Gramsevak Admin (Demo)" },
  description: `Prototype admin panel for ${village.name.en} Gram Panchayat. Frontend demo only.`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#11111b" },
  ],
};

/**
 * Separate root layout for the admin panel (English interface).
 * NOTE: this is a frontend prototype with NO real authentication.
 */
export default async function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  const seed = await getAdminSeedData();
  return (
    <html lang="en-IN" className={fontVariables} suppressHydrationWarning>
      <body className="min-h-dvh bg-subtle font-sans text-ink antialiased">
        <ThemeScript />
        <ToastProvider>
          <AdminDataProvider seed={seed}>{children}</AdminDataProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
