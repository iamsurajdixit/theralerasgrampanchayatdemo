import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { NoticeBrowser } from "@/components/public/notice-browser";
import { Callout, Container } from "@/components/ui/primitives";
import { localePath } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { toNoticeListEntry } from "@/lib/notices";
import { getPublishedNotices } from "@/lib/repositories";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, dict } = await getI18n();
  return pageMetadata({ lang, path: "/notices", title: dict.notices.metaTitle, description: dict.notices.metaDescription });
}

export default async function NoticesPage() {
  const { lang, dict } = await getI18n();
  const notices = (await getPublishedNotices()).map((notice) => toNoticeListEntry(notice, lang));
  const important = notices.filter((notice) => notice.important);
  const t = dict.notices;

  return (
    <>
      <PageHeader
        title={t.title}
        description={t.intro}
        breadcrumbLabel={dict.common.breadcrumb}
        breadcrumbs={[{ label: dict.nav.home, href: localePath(lang, "/") }, { label: t.title }]}
      />
      <Container className="py-10 sm:py-12">
        <Callout className="mb-8">{t.demoNote}</Callout>

        {important.length > 0 && (
          <section aria-labelledby="important-notices" className="mb-12">
            <h2 id="important-notices" className="mb-4 flex items-center gap-2 text-2xl font-bold">
              <Megaphone aria-hidden="true" className="size-6 text-notice-700" />
              {t.importantTitle}
            </h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {important.map((notice) => (
                <li key={notice.id}>
                  <article className="flex h-full flex-col rounded-[var(--radius-card)] border border-notice-200 bg-notice-50 p-5">
                    <time dateTime={notice.isoDate} className="text-sm font-medium text-notice-700">
                      {notice.date}
                    </time>
                    <h3 className="mt-1 text-xl font-bold">{notice.title}</h3>
                    <p className="mt-2 text-ink-muted">{notice.summary}</p>
                    <Link
                      href={notice.href}
                      className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 font-semibold text-brand-800 hover:underline"
                    >
                      {t.readNotice}
                      <ArrowRight aria-hidden="true" className="size-4" />
                      <span className="sr-only">: {notice.title}</span>
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="all-notices">
          <h2 id="all-notices" className="mb-4 text-2xl font-bold">
            {t.allNotices}
          </h2>
          <NoticeBrowser notices={notices} />
        </section>
      </Container>
    </>
  );
}
