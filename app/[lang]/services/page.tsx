import type { Metadata } from "next";
import { Building, Landmark } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ServiceDirectory } from "@/components/public/service-directory";
import { Callout, Container } from "@/components/ui/primitives";
import { localePath } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { getServices } from "@/lib/repositories";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, dict } = await getI18n();
  return pageMetadata({ lang, path: "/services", title: dict.services.metaTitle, description: dict.services.metaDescription });
}

export default async function ServicesPage() {
  const { lang, dict } = await getI18n();
  const services = await getServices();
  const t = dict.services;

  return (
    <>
      <PageHeader
        title={t.title}
        description={t.intro}
        breadcrumbLabel={dict.common.breadcrumb}
        breadcrumbs={[{ label: dict.nav.home, href: localePath(lang, "/") }, { label: t.title }]}
      />
      <Container className="py-10 sm:py-12">
        <Callout tone="warning" className="mb-6">
          {t.prototypeNote}
        </Callout>

        <section aria-labelledby="authority-legend" className="mb-8 grid gap-3 sm:grid-cols-2">
          <h2 id="authority-legend" className="sr-only">
            {t.legendTitle}
          </h2>
          <div className="flex gap-3 rounded-[var(--radius-card)] border border-brand-200 bg-brand-50 p-4">
            <Landmark aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-brand-700" />
            <p>
              <strong className="block text-brand-900">{t.authority["gram-panchayat"]}</strong>
              <span className="text-ink-muted">{t.legendGp}</span>
            </p>
          </div>
          <div className="flex gap-3 rounded-[var(--radius-card)] border border-info-200 bg-info-50 p-4">
            <Building aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-info-700" />
            <p>
              <strong className="block text-info-700">{t.authority["other-department"]}</strong>
              <span className="text-ink-muted">{t.legendOther}</span>
            </p>
          </div>
        </section>

        <ServiceDirectory services={services} />

        <p className="mt-10 text-sm text-ink-soft">{t.verifyNote}</p>
      </Container>
    </>
  );
}
