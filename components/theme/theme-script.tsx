"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { applyTheme, readStoredTheme, systemTheme, themeBootScript } from "@/lib/theme";

/**
 * Inserts the theme boot script into the server-rendered <head> so the right
 * theme is applied before first paint (no flash). `useServerInsertedHTML`
 * avoids React's warning about rendering <script> tags. Render once per root
 * layout.
 */
export function ThemeScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script id="theme-boot" dangerouslySetInnerHTML={{ __html: themeBootScript }} />;
  });

  // In development, Strict Mode remounts reset <html> attributes that React
  // does not manage. Re-apply the theme before paint (a no-op in production).
  useLayoutEffect(() => {
    applyTheme(readStoredTheme() ?? systemTheme());
  }, []);

  return null;
}
