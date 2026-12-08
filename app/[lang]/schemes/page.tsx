import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { SchemeDirectory } from "@/components/public/scheme-directory";
import { Callout, Container } from "@/components/ui/primitives";
import { localePath } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { getPublicSchemes } from "@/lib/repositories";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, dict } = await getI18n();
  return pageMetadata({ lang, path: "/schemes", title: dict.schemes.metaTitle, description: dict.schemes.metaDescription });
}

export default async function SchemesPage() {
  const { lang, dict } = await getI18n();
  const schemes = await getPublicSchemes();

  return (
    <>
      <PageHeader
        title={dict.schemes.title}
        description={dict.schemes.intro}
        breadcrumbLabel={dict.common.breadcrumb}
        breadcrumbs={[{ label: dict.nav.home, href: localePath(lang, "/") }, { label: dict.schemes.title }]}
      />
      <Container className="py-10 sm:py-12">
        <Callout tone="warning" className="mb-8">
          {dict.schemes.disclaimer}
        </Callout>
        <SchemeDirectory schemes={schemes} />
      </Container>
    </>
  );
}
