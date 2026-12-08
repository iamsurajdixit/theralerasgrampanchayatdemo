import Link from "next/link";
import { ArrowRight, Building, ChevronDown, Clock, ExternalLink, Landmark, Star } from "lucide-react";
import { buttonClasses, ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Badge, IconChip } from "@/components/ui/primitives";
import { localePath, pick, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils/cn";
import type { ServiceInfo } from "@/types";

export function AuthorityBadge({ service, dict }: { service: ServiceInfo; dict: Dictionary }) {
  const gp = service.authority === "gram-panchayat";
  return (
    <Badge tone={gp ? "green" : "blue"}>
      {gp ? <Landmark aria-hidden="true" /> : <Building aria-hidden="true" />}
      {dict.services.authority[service.authority]}
    </Badge>
  );
}

/**
 * Full service card used in the services directory. The title link is
 * stretched over the whole card so any tap opens the service; the details
 * toggle and the buttons sit above it and keep their own actions.
 */
export function ServiceCard({ service, lang, dict }: { service: ServiceInfo; lang: Locale; dict: Dictionary }) {
  const detailHref = localePath(lang, `/services/${service.slug}`);
  const t = dict.services;
  const gp = service.authority === "gram-panchayat";

  return (
    <article className="lift group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-card p-5 shadow-[var(--shadow-card)] hover:border-brand-300 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <IconChip size="lg" className={cn("lift-icon", !gp && "bg-info-50 text-info-700 ring-info-200")}>
          <Icon name={service.icon} />
        </IconChip>
        <div className="flex flex-wrap justify-end gap-1.5">
          {service.featured && (
            <Badge tone="amber">
              <Star aria-hidden="true" />
              {t.frequentlyUsed}
            </Badge>
          )}
          <AuthorityBadge service={service} dict={dict} />
        </div>
      </div>

      <h3 className="mt-4 text-xl font-bold leading-snug sm:text-[1.35rem]">
        <Link
          href={detailHref}
          className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] group-hover:text-brand-700 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-500"
        >
          {pick(service.title, lang)}
        </Link>
      </h3>
      <p className="mt-2 text-ink-muted">{pick(service.summary, lang)}</p>

      <p className="mt-3 flex items-start gap-2 text-[0.95rem]">
        <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-600" />
        <span>
          <span className="font-semibold">{t.processingTime}:</span> {pick(service.processingTime, lang)}
        </span>
      </p>

      <details className="details-reset relative z-10 mt-4 rounded-[var(--radius-control)] border border-line bg-subtle">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-control)] px-4 font-semibold text-brand-800 hover:bg-brand-50">
          {t.showDetails}
          <ChevronDown aria-hidden="true" className="details-chevron size-5 shrink-0" />
        </summary>
        <div className="space-y-4 border-t border-line px-4 py-4 text-[0.95rem]">
          {service.eligibility && (
            <div>
              <h4 className="font-semibold">{t.eligibility}</h4>
              <p className="mt-1 text-ink-muted">{pick(service.eligibility, lang)}</p>
            </div>
          )}
          <div>
            <h4 className="font-semibold">{t.documents}</h4>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-ink-muted">
              {service.documents.map((doc, index) => (
                <li key={index}>{pick(doc, lang)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">{t.process}</h4>
            <ol className="mt-1 list-decimal space-y-1 pl-5 text-ink-muted">
              {service.process.map((step, index) => (
                <li key={index}>{pick(step, lang)}</li>
              ))}
            </ol>
          </div>
        </div>
      </details>

      <div className="relative z-10 mt-auto flex flex-col gap-2 pt-5 min-[420px]:flex-row min-[420px]:flex-wrap">
        {service.hasApplicationForm ? (
          <>
            <ButtonLink href={`${detailHref}#apply`} className="min-[420px]:flex-1 sm:flex-none">
              {t.applyNow}
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink href={detailHref} variant="outline" className="min-[420px]:flex-1 sm:flex-none">
              {t.viewDetails}
            </ButtonLink>
          </>
        ) : service.officialPortal ? (
          <>
            <a
              href={service.officialPortal.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "secondary", className: "min-[420px]:flex-1 sm:flex-none" })}
            >
              {t.visitPortal}
              <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">{dict.common.opensNewTab}</span>
            </a>
            <ButtonLink href={detailHref} variant="outline" className="min-[420px]:flex-1 sm:flex-none">
              {t.viewDetails}
            </ButtonLink>
          </>
        ) : (
          <>
            <ButtonLink href={detailHref} className="min-[420px]:flex-1 sm:flex-none">
              {t.viewDetails}
            </ButtonLink>
            <ButtonLink href={localePath(lang, "/contact")} variant="outline" className="min-[420px]:flex-1 sm:flex-none">
              {t.contactOffice}
            </ButtonLink>
          </>
        )}
      </div>
    </article>
  );
}

/**
 * Compact tile used on the home page. A row on the narrowest phones,
 * a small card from 400px (two per row).
 */
export function ServiceTile({ service, lang }: { service: ServiceInfo; lang: Locale }) {
  return (
    <Link
      href={localePath(lang, `/services/${service.slug}`)}
      className="lift group relative flex h-full items-center gap-3.5 rounded-[var(--radius-card)] border border-line bg-card p-4 shadow-[var(--shadow-card)] hover:border-brand-300 min-[400px]:flex-col min-[400px]:items-start sm:p-5"
    >
      <IconChip className="lift-icon group-hover:bg-brand-100">
        <Icon name={service.icon} />
      </IconChip>
      <span className="min-w-0 flex-1">
        <span className="block text-[1.05rem] font-bold leading-snug group-hover:text-brand-700 sm:text-lg">
          {pick(service.title, lang)}
        </span>
        <span className="mt-1 line-clamp-2 hidden text-[0.95rem] text-ink-muted sm:block">{pick(service.summary, lang)}</span>
      </span>
      <ArrowRight
        aria-hidden="true"
        className="lift-arrow size-5 shrink-0 text-brand-600 min-[400px]:absolute min-[400px]:top-5 min-[400px]:right-4 sm:top-6 sm:right-5"
      />
    </Link>
  );
}
