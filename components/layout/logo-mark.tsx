import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { siteConfig } from "@/lib/site";

/**
 * Official Raleras Gram Panchayat logo (transparent PNG, square artwork).
 * The artwork is shown exactly as designed: `object-contain` inside a square
 * box keeps the aspect ratio and transparency, so it is never stretched.
 * Size it with a `size-*` class. `tone` is kept for backwards compatibility;
 * the logo reads well on both light and dark backgrounds.
 */
export function LogoMark({
  className,
  priority = false,
}: {
  className?: string;
  tone?: "brand" | "light";
  priority?: boolean;
}) {
  return (
    <Image
      src={siteConfig.logo}
      alt=""
      aria-hidden="true"
      width={256}
      height={256}
      sizes="96px"
      priority={priority}
      className={cn("shrink-0 object-contain", className)}
    />
  );
}
