import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { ThemeScript } from "@/components/theme/theme-script";
import { LogoMark } from "@/components/layout/logo-mark";
import { fontVariables } from "@/lib/fonts";
import { en } from "@/lib/i18n/dictionaries/en";
import { mr } from "@/lib/i18n/dictionaries/mr";

export const metadata: Metadata = {
  title: `${mr.notFound.title} | ${en.notFound.title}`,
};

/**
 * 404 page for URLs that match no route at all (e.g. /admin/unknown).
 * It renders outside every layout, so both languages are shown in
 * clearly separated blocks.
 */
export default function GlobalNotFound() {
  return (
    <html lang="mr-IN" className={fontVariables} suppressHydrationWarning>
      <body className="grid min-h-dvh place-items-center bg-page px-4 font-sans text-ink">
        <ThemeScript />
        <main className="w-full max-w-lg rounded-[var(--radius-card)] border border-line bg-card p-8 text-center shadow-[var(--shadow-card)]">
          <LogoMark className="mx-auto size-24" />
          <p className="mt-4 text-5xl font-extrabold text-brand-700">404</p>
          <div className="mt-6 space-y-2">
            <h1 className="text-2xl font-bold">{mr.notFound.title}</h1>
            <p className="text-ink-muted">{mr.notFound.text}</p>
            <Link href="/" className="inline-block font-semibold text-brand-700 underline underline-offset-4">
              {mr.notFound.home}
            </Link>
          </div>
          <hr className="my-6 border-line" />
          <div lang="en-IN" className="space-y-2">
            <h2 className="text-xl font-bold">{en.notFound.title}</h2>
            <p className="text-ink-muted">{en.notFound.text}</p>
            <Link href="/en" className="inline-block font-semibold text-brand-700 underline underline-offset-4">
              {en.notFound.home}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
