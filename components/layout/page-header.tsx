import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/primitives";

export interface Crumb {
  label: string;
  href?: string;
}

/** Title band shown at the top of every inner public page. */
export function PageHeader({
  title,
  description,
  breadcrumbs,
  breadcrumbLabel = "Breadcrumb",
  children,
}: {
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  breadcrumbLabel?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-line bg-subtle">
      {/* Soft decorative field lines */}
      <svg aria-hidden="true" viewBox="0 0 600 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-brand-100 sm:h-32">
        <path d="M0 150 C150 110 300 190 600 120 V200 H0Z" fill="currentColor" opacity=".55" />
        <path d="M0 180 C200 140 380 200 600 160 V200 H0Z" fill="currentColor" />
      </svg>
      <Container className="relative py-9 sm:py-12">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label={breadcrumbLabel} className="mb-3">
            <ol className="flex flex-wrap items-center gap-1 text-[0.95rem] text-ink-muted">
              {breadcrumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1">
                  {index > 0 && <ChevronRight aria-hidden="true" className="size-4 text-ink-soft" />}
                  {crumb.href ? (
                    <Link href={crumb.href} className="inline-flex min-h-10 items-center font-medium text-brand-700 underline-offset-4 hover:underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="text-[2rem] leading-[1.3] sm:text-[2.75rem]">{title}</h1>
        {description && <p className="mt-3 max-w-3xl text-lg text-ink-muted sm:text-xl">{description}</p>}
        {children}
      </Container>
    </div>
  );
}
