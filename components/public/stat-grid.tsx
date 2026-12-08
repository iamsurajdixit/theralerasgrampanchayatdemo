import { Icon } from "@/components/ui/icon";
import { IconChip } from "@/components/ui/primitives";
import { pick, type Locale } from "@/lib/i18n/config";
import { formatNumber } from "@/lib/utils/format";
import type { VillageStat } from "@/types";

/** Village statistics; the cards fade in one after another when scrolled into view. */
export function StatGrid({ stats, lang }: { stats: VillageStat[]; lang: Locale }) {
  return (
    <dl data-reveal-stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="flex flex-col rounded-[var(--radius-card)] border border-line bg-card p-4 shadow-[var(--shadow-card)] sm:p-5"
        >
          <IconChip size="sm">
            <Icon name={stat.icon} />
          </IconChip>
          <dt className="mt-3 text-[0.95rem] leading-snug text-ink-muted">{pick(stat.label, lang)}</dt>
          <dd className="mt-0.5 text-gradient self-start text-[1.75rem] font-extrabold leading-tight tabular-nums sm:text-[2rem]">
            {formatNumber(stat.value, lang)}
            {stat.unit && <span className="ml-0.5 text-xl">{pick(stat.unit, lang)}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
