import { ChevronDown, ExternalLink } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { Badge, Card, IconChip } from "@/components/ui/primitives";
import { pick, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Scheme, SchemeCategory } from "@/types";

const categoryIcons: Record<SchemeCategory, IconName> = {
  "rural-development": "landmark",
  agriculture: "sprout",
  housing: "house",
  "women-child": "family",
  health: "health",
};

export function SchemeCard({
  scheme,
  lang,
  dict,
  compact = false,
}: {
  scheme: Scheme;
  lang: Locale;
  dict: Dictionary;
  compact?: boolean;
}) {
  const t = dict.schemes;
  const title = pick(scheme.title, lang);

  return (
    <Card className="lift flex h-full flex-col p-5 hover:border-brand-300 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <IconChip className="lift-icon">
          <Icon name={categoryIcons[scheme.category]} />
        </IconChip>
        <div className="flex flex-wrap justify-end gap-1.5">
          <Badge tone={scheme.level === "state" ? "amber" : "blue"}>{t.levels[scheme.level]}</Badge>
          {!compact && <Badge tone="green">{t.categories[scheme.category]}</Badge>}
        </div>
      </div>
      <h3 className="mt-4 text-xl font-bold leading-snug">{title}</h3>
      <p className="mt-2 text-ink-muted">{pick(scheme.description, lang)}</p>

      {!compact && (
        <details className="details-reset mt-4 rounded-[var(--radius-control)] border border-line bg-subtle">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-control)] px-4 font-semibold text-brand-800 hover:bg-brand-50">
            {t.eligibility} · {t.documents}
            <ChevronDown aria-hidden="true" className="details-chevron size-5 shrink-0" />
          </summary>
          <div className="space-y-4 border-t border-line px-4 py-4 text-[0.95rem]">
            <div>
              <h4 className="font-semibold">{t.eligibility}</h4>
              <p className="mt-1 text-ink-muted">{pick(scheme.eligibility, lang)}</p>
            </div>
            <div>
              <h4 className="font-semibold">{t.documents}</h4>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-ink-muted">
                {scheme.documents.map((doc, index) => (
                  <li key={index}>{pick(doc, lang)}</li>
                ))}
              </ul>
            </div>
          </div>
        </details>
      )}

      <div className="mt-auto pt-5">
        <a
          href={scheme.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses({ variant: compact ? "ghost" : "secondary", className: compact ? "-ml-3" : "w-full sm:w-auto" })}
        >
          {compact ? t.learnMore : t.learnMoreLong}
          <ExternalLink aria-hidden="true" className="size-4" />
          <span className="sr-only">
            : {title} {dict.common.opensNewTab}
          </span>
        </a>
      </div>
    </Card>
  );
}
