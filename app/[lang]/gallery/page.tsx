import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { GalleryGrid } from "@/components/public/gallery-grid";
import { Callout, Container } from "@/components/ui/primitives";
import { localePath, pick } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { getGalleryItems } from "@/lib/repositories";
import { formatDate } from "@/lib/utils/format";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, dict } = await getI18n();
  return pageMetadata({ lang, path: "/gallery", title: dict.gallery.metaTitle, description: dict.gallery.metaDescription });
}

export default async function GalleryPage() {
  const { lang, dict } = await getI18n();
  const items = (await getGalleryItems()).map((item) => ({
    id: item.id,
    category: item.category,
    src: item.src,
    width: item.width,
    height: item.height,
    title: pick(item.title, lang),
    alt: pick(item.alt, lang),
    date: formatDate(item.date, lang),
  }));

  return (
    <>
      <PageHeader
        title={dict.gallery.title}
        description={dict.gallery.intro}
        breadcrumbLabel={dict.common.breadcrumb}
        breadcrumbs={[{ label: dict.nav.home, href: localePath(lang, "/") }, { label: dict.gallery.title }]}
      />
      <Container className="py-10 sm:py-12">
        <Callout className="mb-8">{dict.gallery.demoNote}</Callout>
        <GalleryGrid items={items} />
      </Container>
    </>
  );
}
