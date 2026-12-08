import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShieldCheck, UserRound } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Badge, IconChip } from "@/components/ui/primitives";
import { homeSectionText as h, type DevelopmentArea, type ExternalServiceLink, type OfficialProfile, type QuickAccessItem } from "@/lib/data/home-sections";
import { localePath, pick, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils/cn";

/** Hostname shown under official links so people can see where they are going. */
function hostOf(url: string) {
  return new URL(url).hostname;
}

/* ------------------------------------------------------------------ */
/* Quick access                                                        */
/* ------------------------------------------------------------------ */

export function QuickAccess({ items, lang }: { items: QuickAccessItem[]; lang: Locale }) {
  return (
    <nav aria-label={pick(h.quickAccessTitle, lang)}>
      <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3">
        {items.map((item) => {
          const href = item.href.startsWith("#") || item.external ? item.href : localePath(lang, item.href);
          return (
            <li key={item.id}>
              <Link
                href={href}
                className="lift group flex h-full min-h-[6.25rem] flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border border-line bg-card px-1.5 py-3 text-center shadow-[var(--shadow-card)] hover:border-brand-300"
              >
                <span
                  aria-hidden="true"
                  className="lift-icon grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100 group-hover:bg-brand-100"
                >
                  <Icon name={item.icon} className="size-6" />
                </span>
                <span className="text-[0.95rem] font-bold leading-snug sm:text-base">{pick(item.label, lang)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Official external services                                          */
/* ------------------------------------------------------------------ */

const newTab = { mr: "(अधिकृत शासकीय वेबसाइट नवीन टॅबमध्ये उघडेल)", en: "(opens the official government website in a new tab)" };

export function ExternalServiceCard({
  service,
  lang,
  highlight = false,
  className,
}: {
  service: ExternalServiceLink;
  lang: Locale;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-[var(--radius-card)] border bg-card p-5 shadow-[var(--shadow-card)] sm:p-6",
        highlight ? "border-brand-200" : "border-line",
        className,
      )}
    >
      {highlight && (
        <span aria-hidden="true" className="gradient-primary absolute inset-x-0 top-0 h-1 rounded-t-[var(--radius-card)]" />
      )}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <IconChip size="lg" className={highlight ? "gradient-primary text-on-primary! ring-0!" : undefined}>
          <Icon name={service.icon} />
        </IconChip>
        <Badge tone="blue">
          <ShieldCheck aria-hidden="true" />
          {pick(h.officialPortal, lang)}
        </Badge>
      </div>

      <h3 className="mt-4 text-xl font-bold leading-snug sm:text-[1.3rem]">{pick(service.title, lang)}</h3>
      <p className="mt-2 text-ink-muted">{pick(service.description, lang)}</p>
      <p className="mt-3 text-sm text-ink-soft">
        {pick(service.portal, lang)} · <span className="break-all">{hostOf(service.url)}</span>
      </p>

      <div className="mt-auto flex flex-col gap-2 pt-5">
        <a
          href={service.url}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses({ variant: highlight ? "gradient" : "primary", className: "w-full" })}
        >
          {pick(service.cta, lang)}
          <ExternalLink aria-hidden="true" className="size-4" />
          <span className="sr-only">{pick(newTab, lang)}</span>
        </a>
        {service.secondary && (
          <a
            href={service.secondary.url}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "outline", className: "w-full" })}
          >
            {pick(service.secondary.label, lang)}
            <ExternalLink aria-hidden="true" className="size-4" />
            <span className="sr-only">{pick(newTab, lang)}</span>
          </a>
        )}
      </div>
    </article>
  );
}

/** Highlighted RTI tile for the online-services grid (opens the RTI info page). */
export function RtiServiceTile({ service, lang }: { service: ExternalServiceLink; lang: Locale }) {
  return (
    <Link
      href={localePath(lang, "/services/rti")}
      className="lift group relative flex h-full items-center gap-3.5 overflow-hidden rounded-[var(--radius-card)] border border-brand-200 bg-card p-4 shadow-[var(--shadow-card)] hover:border-brand-300 min-[400px]:flex-col min-[400px]:items-start sm:p-5"
    >
      <span aria-hidden="true" className="gradient-primary absolute inset-x-0 top-0 h-1" />
      <IconChip className="lift-icon gradient-primary text-on-primary! ring-0!">
        <Icon name={service.icon} />
      </IconChip>
      <span className="min-w-0 flex-1">
        <span className="block text-[1.05rem] font-bold leading-snug group-hover:text-brand-700 sm:text-lg">
          {pick(service.title, lang)}
        </span>
        <span className="mt-1 line-clamp-2 hidden text-[0.95rem] text-ink-muted sm:block">{pick(service.description, lang)}</span>
        <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-semibold text-info-700">
          <ShieldCheck aria-hidden="true" className="size-4" />
          {pick(h.officialPortal, lang)}
        </span>
      </span>
      <ArrowRight
        aria-hidden="true"
        className="lift-arrow size-5 shrink-0 text-brand-600 min-[400px]:absolute min-[400px]:top-5 min-[400px]:right-4 sm:top-6 sm:right-5"
      />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Officials                                                           */
/* ------------------------------------------------------------------ */

function Portrait({ profile, lang, className }: { profile: OfficialProfile; lang: Locale; className?: string }) {
  return (
    <span className={cn("gradient-lavender block rounded-[1.15rem] p-[3px]", className)}>
      <span className="relative block aspect-square overflow-hidden rounded-[1rem] bg-subtle">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={`${pick(profile.name, lang)} — ${pick(profile.designation, lang)}`}
            fill
            sizes="(min-width: 1024px) 176px, (min-width: 640px) 160px, 45vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          />
        ) : (
          <span className="flex size-full flex-col items-center justify-center gap-1.5 bg-linear-to-b from-subtle to-brand-50 text-ink-soft">
            <UserRound aria-hidden="true" className="size-[42%] stroke-[1.4] text-brand-300" />
            <span className="px-2 text-center text-xs font-semibold sm:text-sm">{pick(h.photoToBeAdded, lang)}</span>
          </span>
        )}
      </span>
    </span>
  );
}

/** Portrait card: photo, then name and designation. */
export function OfficialCard({ profile, lang }: { profile: OfficialProfile; lang: Locale }) {
  return (
    <article className="lift group flex h-full flex-col items-center rounded-[var(--radius-card)] border border-line bg-card p-3.5 text-center shadow-[var(--shadow-card)] hover:border-brand-300 sm:p-5">
      <Portrait profile={profile} lang={lang} className="w-full max-w-[11rem]" />
      <h3 className="mt-3.5 text-[1.05rem] font-bold leading-snug sm:text-lg">{pick(profile.name, lang)}</h3>
      <p className="mt-0.5 text-[0.95rem] leading-snug text-brand-700">{pick(profile.designation, lang)}</p>
      {profile.sample && (
        <Badge tone="amber" className="mt-2.5">
          {pick(h.sampleInfo, lang)}
        </Badge>
      )}
    </article>
  );
}

/** Compact horizontal card for the Gram Panchayat office-bearers. */
export function OfficeBearerCard({ profile, lang }: { profile: OfficialProfile; lang: Locale }) {
  return (
    <article className="lift group flex h-full items-center gap-4 rounded-[var(--radius-card)] border border-line bg-card p-4 shadow-[var(--shadow-card)] hover:border-brand-300 sm:p-5">
      <Portrait profile={profile} lang={lang} className="w-[5.5rem] shrink-0 sm:w-24" />
      <div className="min-w-0">
        <p className="text-[0.95rem] font-bold text-brand-700">{pick(profile.designation, lang)}</p>
        <h3 className="mt-0.5 text-lg font-bold leading-snug">{pick(profile.name, lang)}</h3>
        {profile.sample && (
          <Badge tone="amber" className="mt-2">
            {pick(h.sampleInfo, lang)}
          </Badge>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Village development                                                 */
/* ------------------------------------------------------------------ */

export function DevelopmentCard({ area, lang }: { area: DevelopmentArea; lang: Locale }) {
  return (
    <article className="lift group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-card shadow-[var(--shadow-card)] hover:border-brand-300">
      <span className="gradient-soft relative hidden aspect-[16/10] overflow-hidden sm:block">
        {area.image ? (
          <Image
            src={area.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100 dark:brightness-[0.86]"
          />
        ) : (
          <span aria-hidden="true" className="grid size-full place-items-center text-brand-400">
            <Icon name={area.icon} className="size-14 stroke-[1.4]" />
          </span>
        )}
      </span>
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <IconChip size="sm" className="lift-icon sm:hidden">
          <Icon name={area.icon} />
        </IconChip>
        <h3 className="mt-2.5 text-[1.05rem] font-bold leading-snug sm:mt-0 sm:text-lg">{pick(area.title, lang)}</h3>
        <p className="mt-1 line-clamp-4 text-sm text-ink-muted sm:text-[0.95rem]">{pick(area.description, lang)}</p>
      </div>
    </article>
  );
}
