import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CircleCheck, UserRound } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { MapPlaceholder } from "@/components/public/map-placeholder";
import { StatGrid } from "@/components/public/stat-grid";
import { Icon } from "@/components/ui/icon";
import { Badge, Callout, Card, Container } from "@/components/ui/primitives";
import { localePath, pick } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { getVillageInfo } from "@/lib/repositories";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, dict } = await getI18n();
  return pageMetadata({ lang, path: "/about", title: dict.about.metaTitle, description: dict.about.metaDescription });
}

export default async function AboutPage() {
  const { lang, dict } = await getI18n();
  const village = await getVillageInfo();
  const t = dict.about;

  const sections = [
    { id: "introduction", title: t.introductionTitle },
    { id: "history", title: t.historyTitle },
    { id: "geography", title: t.geographyTitle },
    { id: "population", title: t.demographicsTitle },
    { id: "development", title: t.developmentTitle },
    { id: "facilities", title: t.facilitiesTitle },
    { id: "representatives", title: t.representativesTitle },
    { id: "map", title: t.mapTitle },
  ];

  return (
    <>
      <PageHeader
        title={t.title}
        description={t.intro}
        breadcrumbLabel={dict.common.breadcrumb}
        breadcrumbs={[{ label: dict.nav.home, href: localePath(lang, "/") }, { label: t.title }]}
      />

      <Container className="grid gap-10 py-10 sm:py-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label={t.onThisPage} className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-2 font-bold">{t.onThisPage}</p>
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0.5">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-10 items-center rounded-md border border-line bg-card px-3 text-[0.95rem] text-ink-muted hover:border-brand-300 hover:text-brand-800 lg:w-full lg:border-0 lg:bg-transparent lg:px-2"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-12">
          <Callout tone="warning">{t.demoContentNote}</Callout>

          <AboutSection id="introduction" title={t.introductionTitle}>
            <p className="text-lg">{pick(village.introduction, lang)}</p>
          </AboutSection>

          <AboutSection id="history" title={t.historyTitle}>
            <p>{pick(village.history, lang)}</p>
          </AboutSection>

          <AboutSection id="geography" title={t.geographyTitle}>
            <p>{pick(village.geography, lang)}</p>
          </AboutSection>

          <AboutSection id="population" title={t.demographicsTitle} badge={dict.common.demoData}>
            <div className="space-y-4">
              <StatGrid stats={village.stats} lang={lang} />
              <StatGrid stats={village.demographics} lang={lang} />
            </div>
          </AboutSection>

          <AboutSection id="development" title={t.developmentTitle}>
            <ul className="space-y-3">
              {village.development.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <CircleCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-600" />
                  <span>{pick(item, lang)}</span>
                </li>
              ))}
            </ul>
          </AboutSection>

          <AboutSection id="facilities" title={t.facilitiesTitle}>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {village.facilities.map((facility) => (
                <li key={facility.id}>
                  <Card className="flex h-full gap-3 p-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                      <Icon name={facility.icon} className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-bold">{pick(facility.name, lang)}</h3>
                      <p className="text-[0.95rem] text-ink-muted">{pick(facility.description, lang)}</p>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </AboutSection>

          <AboutSection id="representatives" title={t.representativesTitle}>
            <p className="mb-4 text-ink-muted">{t.representativesNote}</p>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {village.representatives.map((person) => (
                <li key={person.id}>
                  <Card className="flex items-center gap-3 p-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800">
                      <UserRound aria-hidden="true" className="size-6" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-bold">
                        {pick(person.role, lang)}
                        {person.ward && <span className="font-normal text-ink-muted"> · {pick(person.ward, lang)}</span>}
                      </p>
                      <p className="text-ink-soft italic">{pick(person.name, lang)}</p>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </AboutSection>

          <AboutSection id="map" title={t.mapTitle}>
            <MapPlaceholder label={t.mapPlaceholder} note={t.mapNote} />
          </AboutSection>
        </div>
      </Container>
    </>
  );
}

function AboutSection({ id, title, badge, children }: { id: string; title: string; badge?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-reveal>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h2 id={`${id}-title`} className="text-2xl font-bold">
          {title}
        </h2>
        {badge && <Badge tone="amber">{badge}</Badge>}
      </div>
      <div className="text-ink-muted">{children}</div>
    </section>
  );
}
