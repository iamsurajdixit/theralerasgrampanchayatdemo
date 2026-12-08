import type { NoticeListEntry } from "@/components/public/notice-item";
import { localePath, pick, type Locale } from "@/lib/i18n/config";
import { formatDate } from "@/lib/utils/format";
import type { Notice } from "@/types";

/** Localizes and formats a notice on the server for list display. */
export function toNoticeListEntry(notice: Notice, lang: Locale): NoticeListEntry {
  return {
    id: notice.id,
    href: localePath(lang, `/notices/${notice.id}`),
    category: notice.category,
    title: pick(notice.title, lang),
    summary: pick(notice.summary, lang),
    date: formatDate(notice.publishedOn, lang),
    isoDate: notice.publishedOn,
    important: notice.important,
  };
}
