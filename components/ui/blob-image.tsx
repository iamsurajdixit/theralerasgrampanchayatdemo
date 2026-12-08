"use client";

import { useEffect, useRef } from "react";

/**
 * Shows a preview of a local File (e.g. a selected upload) without sending it
 * anywhere. The object URL is created in an effect and revoked on cleanup, so
 * it stays valid when Next.js hides and re-shows the page (Activity).
 */
export function BlobImage({ file, alt, className }: { file: File; alt: string; className?: string }) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    if (ref.current) ref.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // next/image cannot display blob: URLs, so a plain <img> is used here.
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} alt={alt} className={className} />;
}
