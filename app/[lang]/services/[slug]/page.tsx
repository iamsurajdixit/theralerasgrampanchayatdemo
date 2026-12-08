import type { Metadata } from "next";
import { Suspense } from "react";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Building, Clock, ExternalLink, FileText, ListChecks, Phone, UserRoundCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ApplicationForm } from "@/components/public/application/application-form";
import { AuthorityBadge } from "@/components/public/service-card";
import { buttonClasses, ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Callout, Card, Container } from "@/components/ui/primitives";
import { localePath, pick } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { DetailPageSkeleton } from "@/components/ui/skeleton";
import { pageMetadata } from "@/lib/metadata";
import { getApplicationForm, getServiceBySlug, getServices } from "@/lib/repositories";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

/**
 * The URL param is read inside <Suspense> so the route keeps one shared App
 * Shell for client navigations (Partial Prefetching). Initial loads are still
 * fully prerendered because every param comes from generateStaticParams.
 */
export default function Page({ params }: PageProps<"/[lang]/services/[slug]">) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await getI18n();
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return pageMetadata({
    lang,
    path: `/services/${slug}`,
    title: pick(service.title, lang),
    description: pick(service.summary, lang),
  });
}

async function ServiceDetail({ params }: { params: PageProps<"/[lang]/services/[slug]">["params"] }) {
  const { slug } = await params;
  const { lang, dict } = await getI18n();
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const form = service.hasApplicationForm ? await getApplicationForm(slug) : null;
  const t = dict.services;
  const title = pick(service.title, lang);

  return (
    <>
      <PageHeader
        title={title}
        description={pick(service.summary, lang)}
        breadcrumbLabel={dict.common.breadcrumb}
        breadcrumbs={[
          { label: dict.nav.home, href: localePath(lang, "/") },
          { label: dict.nav.services, href: localePath(lang, "/services") },
          { label: title },
        ]}
      >
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <AuthorityBadge service={service} dict={dict} />
          {service.department && (
            <span className="inline-flex items-center gap-1.5 text-ink-muted">
              <Building aria-hidden="true" className="size-4" />
              {t.department}: {pick(service.department, lang)}
            </span>
          )}
        </div>
      </PageHeader>

      <Container className="grid gap-8 py-10 sm:py-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start">
        {/* Service information */}
        <aside className="space-y-5 lg:sticky lg:top-28">
          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-lg bg-brand-50 text-brand-700">
                <Icon name={service.icon} className="size-6" />
              </span>
              <p className="flex items-start gap-2">
                <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-600" />
                <span>
                  <span className="block text-sm text-ink-soft">{t.processingTime}</span>
                  <span className="font-semibold">{pick(service.processingTime, lang)}</span>
                </span>
              </p>
            </div>

            {service.eligibility && (
              <InfoBlock icon={<UserRoundCheck className="size-5" />} title={t.eligibility}>
                <p>{pick(service.eligibility, lang)}</p>
              </InfoBlock>
            )}
            <InfoBlock icon={<FileText className="size-5" />} title={t.documents}>
              <ul className="list-disc space-y-1 pl-5">
                {service.documents.map((doc, index) => (
                  <li key={index}>{pick(doc, lang)}</li>
                ))}
              </ul>
            </InfoBlock>
            <InfoBlock icon={<ListChecks className="size-5" />} title={t.process}>
              <ol className="list-decimal space-y-1 pl-5">
                {service.process.map((step, index) => (
                  <li key={index}>{pick(step, lang)}</li>
                ))}
              </ol>
            </InfoBlock>
          </Card>
          <p className="text-sm text-ink-soft">{t.verifyNote}</p>
        </aside>

        {/* Action area */}
        <section id="apply" aria-labelledby="apply-heading" className="min-w-0 scroll-mt-6">
          <h2 id="apply-heading" className="mb-5 text-2xl font-bold sm:text-3xl">
            {form ? t.applyTitle : t.process}
          </h2>

          {form ? (
            <ApplicationForm config={form} serviceTitle={title} />
          ) : service.authority === "other-department" ? (
            <Card className="p-6">
              <Callout tone="info">{t.otherDeptNote}</Callout>
              {service.officialPortal && (
                <a
                  href={service.officialPortal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ size: "lg", className: "mt-6 w-full sm:w-auto" })}
                >
                  {t.visitPortal}: {pick(service.officialPortal.name, lang)}
                  <ExternalLink aria-hidden="true" className="size-5" />
                  <span className="sr-only">{dict.common.opensNewTab}</span>
                </a>
              )}
            </Card>
          ) : (
            <Card className="p-6">
              <Callout tone="info">{t.noFormNote}</Callout>
              <ButtonLink href={localePath(lang, "/contact")} size="lg" className="mt-6 w-full sm:w-auto">
                <Phone aria-hidden="true" className="size-5" />
                {t.contactOffice}
              </ButtonLink>
            </Card>
          )}
        </section>
      </Container>
    </>
  );
}

function InfoBlock({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="mt-5 border-t border-line pt-5">
      <h3 className="flex items-center gap-2 font-bold">
        <span aria-hidden="true" className="text-brand-600">
          {icon}
        </span>
        {title}
      </h3>
      <div className="mt-2 text-[0.95rem] text-ink-muted">{children}</div>
    </div>
  );
}
