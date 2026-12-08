import type { ComponentProps, ReactNode } from "react";
import { CircleExclamationPoint, Info, SearchX } from "lucide-react";
import { cn } from "@/lib/utils/cn";

/* Layout ----------------------------------------------------------- */

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)} {...props} />;
}

/** Page section with generous vertical rhythm. `tone="subtle"` alternates the background. */
export function Section({ className, tone = "plain", ...props }: ComponentProps<"section"> & { tone?: "plain" | "subtle" }) {
  return <section className={cn("py-14 sm:py-20", tone === "subtle" && "bg-subtle", className)} {...props} />;
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div data-reveal className={cn("mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-1.5 text-[0.95rem] font-semibold text-brand-700">{eyebrow}</p>}
        <h2 id={id} className="text-[1.75rem] sm:text-[2.25rem]">
          {title}
        </h2>
        {description && <p className="mt-2 text-lg text-ink-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* Surfaces --------------------------------------------------------- */

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-[var(--radius-card)] border border-line bg-card shadow-[var(--shadow-card)]", className)}
      {...props}
    />
  );
}

/** Rounded square that holds a section or card icon. */
export function IconChip({ children, className, size = "md" }: { children: ReactNode; className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "size-10 [&_svg]:size-5", md: "size-12 [&_svg]:size-6", lg: "size-14 [&_svg]:size-7" };
  return (
    <span
      aria-hidden="true"
      className={cn("grid shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100", sizes[size], className)}
    >
      {children}
    </span>
  );
}

/* Badges ----------------------------------------------------------- */

type BadgeTone = "green" | "amber" | "blue" | "red" | "gray";

const badgeTones: Record<BadgeTone, string> = {
  green: "bg-brand-50 text-brand-800 border-brand-200",
  amber: "bg-notice-50 text-notice-700 border-notice-200",
  blue: "bg-info-50 text-info-700 border-info-200",
  red: "bg-danger-50 text-danger-700 border-danger-200",
  gray: "bg-subtle text-ink-muted border-line",
};

export function Badge({
  tone = "gray",
  className,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-sm font-semibold leading-6 whitespace-nowrap [&_svg]:size-3.5",
        badgeTones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* Callouts --------------------------------------------------------- */

export function Callout({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: "info" | "warning";
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const Icon = tone === "warning" ? CircleExclamationPoint : Info;
  return (
    <div
      className={cn(
        "flex gap-3 rounded-[var(--radius-card)] border p-4",
        tone === "warning" ? "border-notice-200 bg-notice-50 text-ink" : "border-info-200 bg-info-50 text-ink",
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn("mt-0.5 size-5 shrink-0", tone === "warning" ? "text-notice-700" : "text-info-700")}
      />
      <div className="min-w-0 text-[0.95rem]">
        {title && <p className="font-semibold">{title}</p>}
        <div className={cn(title && "mt-1", "text-ink-muted")}>{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-[var(--radius-card)] border border-dashed border-line-strong bg-card px-6 py-10 text-center text-ink-muted">
      <SearchX aria-hidden="true" className="mx-auto mb-3 size-10 text-ink-soft" />
      <p>{children}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
