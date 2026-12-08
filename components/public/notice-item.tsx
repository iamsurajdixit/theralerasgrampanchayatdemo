import Link from "next/link";
import { CalendarDays, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { NoticeCategory } from "@/types";

/** Notice data already localized and formatted on the server. */
export interface NoticeListEntry {
  id: string;
  href: string;
  category: NoticeCategory;
  title: string;
  summary: string;
  date: string;
  isoDate: string;
  important: boolean;
}

export function NoticeItem({ notice, dict }: { notice: NoticeListEntry; dict: Dictionary }) {
  return (
    <article className="lift group relative flex h-full gap-4 rounded-[var(--radius-card)] border border-line bg-card p-4 shadow-[var(--shadow-card)] hover:border-brand-300 sm:p-5">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          {notice.important && <Badge tone="amber">{dict.notices.important}</Badge>}
          <Badge tone="gray">{dict.notices.categories[notice.category]}</Badge>
          <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
            <CalendarDays aria-hidden="true" className="size-4" />
            <span className="sr-only">{dict.notices.publishedOn}:</span>
            <time dateTime={notice.isoDate}>{notice.date}</time>
          </span>
        </div>
        <h3 className="mt-2 text-lg font-bold leading-snug sm:text-xl">
          <Link
            href={notice.href}
            className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] group-hover:text-brand-700 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-500"
          >
            {notice.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-ink-muted">{notice.summary}</p>
      </div>
      <ChevronRight aria-hidden="true" className="lift-arrow mt-1 size-5 shrink-0 self-center text-brand-600" />
    </article>
  );
}
