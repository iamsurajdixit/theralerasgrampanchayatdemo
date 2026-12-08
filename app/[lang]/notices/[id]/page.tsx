import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { NoticeItem } from "@/components/public/notice-item";
import { PrintButton } from "@/components/public/print-button";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Callout, Card, Container } from "@/components/ui/primitives";
import { localePath, pick } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { DetailPageSkeleton } from "@/components/ui/skeleton";
import { pageMetadata } from "@/lib/metadata";
import { toNoticeListEntry } from "@/lib/notices";
import { getNoticeById, getPublishedNotices } from "@/lib/repositories";
import { formatDate } from "@/lib/utils/format";

export async function generateStaticParams() {
  const notices = await getPublishedNotices();
  return notices.map((notice) => ({ id: notice.id }));
}

/**
 * The URL param is read inside <Suspense> so the route keeps one shared App
 * Shell for client navigations (Partial Prefetching). Initial loads are still
 * fully prerendered because every param comes from generateStaticParams.
 */
export default function Page({ params }: PageProps<"/[lang]/notices/[id]">) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <NoticeDetail params={params} />
    </Suspense>
  );
}

export async function generateMetadata({ params }: PageProps<"/[lang]/notices/[id]">): Promise<Metadata> {
  const { id } = await params;
  const { lang } = await getI18n();
  const notice = await getNoticeById(id);
  if (!notice) return {};
  return pageMetadata({ lang, path: `/notices/${id}`, title: pick(notice.title, lang), description: pick(notice.summary, lang) });
}

async function NoticeDetail({ params }: { params: PageProps<"/[lang]/notices/[id]">["params"] }) {
  const { id } = await params;
  const { lang, dict } = await getI18n();
  const notice = await getNoticeById(id);
  if (!notice) notFound();

  const t = dict.notices;
  const title = pick(notice.title, lang);
  const paragraphs = pick(notice.body, lang).split("\n\n");
  const related = (await getPublishedNotices())
    .filter((item) => item.id !== notice.id)
    .slice(0, 3)
    .map((item) => toNoticeListEntry(item, lang));

  return (
    <>
      <PageHeader
        title={title}
        breadcrumbLabel={dict.common.breadcrumb}
        breadcrumbs={[
          { label: dict.nav.home, href: localePath(lang, "/") },
          { label: t.title, href: localePath(lang, "/notices") },
          { label: title },
        ]}
      >
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {notice.important && <Badge tone="amber">{t.important}</Badge>}
          <Badge tone="gray">{t.categories[notice.category]}</Badge>
          <span className="inline-flex items-center gap-1.5 text-ink-muted">
            <CalendarDays aria-hidden="true" className="size-4" />
            {t.publishedOn}: <time dateTime={notice.publishedOn}>{formatDate(notice.publishedOn, lang)}</time>
          </span>
        </div>
      </PageHeader>

      <Container className="grid gap-10 py-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="min-w-0">
          <Card className="p-6 sm:p-8">
            <div className="space-y-4 text-lg leading-relaxed">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Card>
          <Callout className="mt-6 print:hidden">{t.demoNote}</Callout>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row print:hidden">
            <ButtonLink href={localePath(lang, "/notices")} variant="outline">
              <ArrowLeft aria-hidden="true" className="size-5" />
              {t.backToNotices}
            </ButtonLink>
            <PrintButton label={t.print} />
          </div>
        </article>

        {related.length > 0 && (
          <aside aria-labelledby="related-notices" className="print:hidden">
            <h2 id="related-notices" className="mb-4 text-xl font-bold">
              {t.relatedTitle}
            </h2>
            <ul className="space-y-3">
              {related.map((item) => (
                <li key={item.id}>
                  <NoticeItem notice={item} dict={dict} />
                </li>
              ))}
            </ul>
          </aside>
        )}
      </Container>
    </>
  );
}
