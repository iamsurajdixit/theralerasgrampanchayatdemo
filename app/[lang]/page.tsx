import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Clock, Info, Mail, MapPin, Megaphone, Phone } from "lucide-react";
import {
  DevelopmentCard,
  ExternalServiceCard,
  OfficeBearerCard,
  OfficialCard,
  QuickAccess,
  RtiServiceTile,
} from "@/components/public/home-sections";
import { NoticeItem } from "@/components/public/notice-item";
import { SchemeCard } from "@/components/public/scheme-card";
import { ServiceTile } from "@/components/public/service-card";
import { StatGrid } from "@/components/public/stat-grid";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Callout, Container, Section, SectionHeader } from "@/components/ui/primitives";
import {
  developmentAreas,
  homeSectionText as h,
  honourableLeaders,
  panchayatOfficeBearers,
  quickAccess,
  rtiService,
  voterServices,
} from "@/lib/data/home-sections";
import { localePath, pick } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { toNoticeListEntry } from "@/lib/notices";
import {
  getGalleryItems,
  getOfficeContact,
  getPublicSchemes,
  getPublishedNotices,
  getServices,
  getVillageInfo,
} from "@/lib/repositories";
import { cn } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/format";

/** Staggered entrance delay for hero elements (see .hero-enter in globals.css). */
const enter = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

export default async function HomePage() {
  const { lang, dict } = await getI18n();
  const t = dict.home;
  const [services, notices, schemes, gallery, village, contact] = await Promise.all([
    getServices(),
    getPublishedNotices(),
    getPublicSchemes(),
    getGalleryItems(),
    getVillageInfo(),
    getOfficeContact(),
  ]);

  // RTI gets its own highlighted tile below, so it is not repeated here.
  const featuredServices = services.filter((service) => service.featured && service.slug !== "rti");
  const announcement = notices.find((notice) => notice.important);
  const latestNotices = notices.slice(0, 3).map((notice) => toNoticeListEntry(notice, lang));
  const featuredSchemes = schemes.filter((scheme) => scheme.featured).slice(0, 4);
  const activities = gallery.slice(0, 3);

  return (
    <>
      {/* 1. Hero */}
      <section aria-labelledby="hero-title" className="gradient-soft relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(232_164_74/0.20),transparent)] dark:bg-[radial-gradient(closest-side,rgb(169_154_251/0.12),transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-40 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(117_102_199/0.16),transparent)] dark:bg-[radial-gradient(closest-side,rgb(169_154_251/0.08),transparent)]"
        />
        <Container className="relative grid items-center gap-8 pt-8 pb-10 sm:pt-14 sm:pb-16 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:pt-18 lg:pb-22">
          <div>
            <p
              className="hero-enter inline-flex items-center gap-2 rounded-full border border-brand-200 bg-card px-3.5 py-1.5 text-[0.95rem] font-semibold text-brand-800 shadow-[var(--shadow-card)]"
              style={enter(0)}
            >
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-accent" />
              {t.heroLocation}
            </p>
            <h1
              id="hero-title"
              className="hero-enter mt-5 text-[clamp(2.1rem,5.4vw+0.6rem,3.9rem)] leading-[1.22] font-extrabold tracking-[-0.01em]"
              style={enter(70)}
            >
              {t.heroTitle.map((line, index) => (
                <span key={index} className={cn("block", index === t.heroAccentLine && "text-gradient")}>
                  {line}
                </span>
              ))}
            </h1>
            <span aria-hidden="true" className="accent-rule hero-enter mt-5" style={enter(120)} />
            <p className="hero-enter mt-5 max-w-xl text-lg text-ink-muted sm:text-xl" style={enter(170)}>
              {t.heroText}
            </p>
            <div className="hero-enter mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap" style={enter(260)}>
              <ButtonLink href={localePath(lang, "/services")} size="lg" variant="gradient" className="group">
                {t.ctaServices}
                <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href={localePath(lang, "/about")} size="lg" variant="outline">
                {t.ctaVillage}
              </ButtonLink>
            </div>
          </div>

          <div className="hero-art relative">
            <div className="gradient-lavender rounded-[1.4rem] p-[3px] shadow-[var(--shadow-raised)]">
              <div className="overflow-hidden rounded-[1.25rem] bg-card">
                <Image
                  src="/images/village-hero.svg"
                  alt={t.heroArtAlt}
                  width={960}
                  height={720}
                  priority
                  sizes="(min-width: 768px) 46vw, 100vw"
                  className="aspect-[4/3] w-full object-cover max-md:max-h-[17rem] dark:brightness-[0.86] dark:saturate-[0.9]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Quick access */}
      <section aria-labelledby="quick-title" className="pt-8 sm:pt-10">
        <Container>
          <h2 id="quick-title" className="mb-3.5 text-xl font-bold sm:text-2xl">
            {pick(h.quickAccessTitle, lang)}
          </h2>
          <QuickAccess items={quickAccess} lang={lang} />
        </Container>
      </section>

      {/* 3. Important announcement */}
      {announcement && (
        <section aria-label={t.announcementLabel} className="pt-8 sm:pt-10">
          <Container>
            <div
              data-reveal
              className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-notice-200 border-l-4 border-l-accent bg-notice-50 p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-card text-notice-700 shadow-[var(--shadow-card)]">
                <Megaphone aria-hidden="true" className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.95rem] font-bold text-notice-700">{t.announcementLabel}</p>
                <p className="mt-0.5 text-xl font-bold leading-snug">{pick(announcement.title, lang)}</p>
                <p className="mt-1 text-ink-muted">
                  <time dateTime={announcement.publishedOn}>{formatDate(announcement.publishedOn, lang)}</time> ·{" "}
                  {pick(announcement.summary, lang)}
                </p>
              </div>
              <ButtonLink href={localePath(lang, `/notices/${announcement.id}`)} variant="outline" className="shrink-0">
                {dict.notices.readNotice}
                <span className="sr-only">: {pick(announcement.title, lang)}</span>
              </ButtonLink>
            </div>
          </Container>
        </section>
      )}

      {/* 4. Online services (with the RTI tile) */}
      <Section aria-labelledby="services-title">
        <Container>
          <SectionHeader
            id="services-title"
            title={t.servicesTitle}
            description={t.servicesText}
            action={
              <ButtonLink href={localePath(lang, "/services")} variant="secondary">
                {t.allServices}
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            }
          />
          <ul data-reveal-stagger className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <li key={service.slug}>
                <ServiceTile service={service} lang={lang} />
              </li>
            ))}
            <li>
              <RtiServiceTile service={rtiService} lang={lang} />
            </li>
          </ul>
        </Container>
      </Section>

      {/* 5. Voter services and RTI (official government portals) */}
      <Section id="voter-services" aria-labelledby="voter-title" tone="subtle" className="scroll-mt-24">
        <Container>
          <SectionHeader id="voter-title" title={pick(h.voterTitle, lang)} description={pick(h.voterText, lang)} />

          <div data-reveal className="mb-6 rounded-[var(--radius-card)] border border-line bg-card p-4 sm:p-5">
            <p className="font-bold">{pick(h.voterStepsTitle, lang)}</p>
            <ol className="mt-3 grid gap-3 sm:grid-cols-3">
              {h.voterSteps.map((step, index) => (
                <li key={index} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="gradient-primary grid size-8 shrink-0 place-items-center rounded-full text-[0.95rem] font-bold text-on-primary"
                  >
                    {index + 1}
                  </span>
                  <span className="text-ink-muted">{pick(step, lang)}</span>
                </li>
              ))}
            </ol>
          </div>

          <ul data-reveal-stagger className="grid gap-4 md:grid-cols-3">
            {voterServices.map((service, index) => (
              <li key={service.id}>
                <ExternalServiceCard service={service} lang={lang} highlight={index === 0} />
              </li>
            ))}
          </ul>

          <Callout className="mt-5">{pick(h.voterDisclaimer, lang)}</Callout>

          <div id="rti" className="mt-12 scroll-mt-24">
            <div data-reveal className="mb-5 max-w-2xl">
              <h2 className="text-[1.5rem] sm:text-[1.9rem]">{pick(h.rtiTitle, lang)}</h2>
              <p className="mt-1.5 text-lg text-ink-muted">{pick(h.rtiText, lang)}</p>
            </div>
            <div data-reveal className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-start">
              <ExternalServiceCard service={rtiService} lang={lang} highlight />
              <div className="flex items-start gap-3 rounded-[var(--radius-card)] border border-info-200 bg-info-50 p-5 sm:p-6">
                <Info aria-hidden="true" className="mt-1 size-5 shrink-0 text-info-700" />
                <p className="text-ink-muted">{pick(h.externalNote, lang)}</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 6 & 7. Honourable ministers / office-bearers, and Gram Panchayat office-bearers */}
      <Section aria-labelledby="leaders-title">
        <Container>
          <SectionHeader id="leaders-title" title={pick(h.leadersTitle, lang)} description={pick(h.leadersText, lang)} />
          <ul data-reveal-stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {honourableLeaders.map((profile) => (
              <li key={profile.id}>
                <OfficialCard profile={profile} lang={lang} />
              </li>
            ))}
          </ul>

          <div className="mt-10 sm:mt-12">
            <SectionHeader
              id="panchayat-title"
              title={pick(h.panchayatTitle, lang)}
              description={pick(h.panchayatText, lang)}
            />
            <ul data-reveal-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {panchayatOfficeBearers.map((profile) => (
                <li key={profile.id}>
                  <OfficeBearerCard profile={profile} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* 8 & 9. About the village + statistics */}
      <Section aria-labelledby="about-title" tone="subtle">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <div data-reveal>
              <p className="mb-1.5 text-[0.95rem] font-semibold text-brand-700">{dict.common.siteShort}</p>
              <h2 id="about-title" className="text-[1.75rem] sm:text-[2.25rem]">
                {t.aboutTitle}
              </h2>
              <span aria-hidden="true" className="accent-rule mt-3" />
              <p className="mt-4 text-lg text-ink-muted">{pick(village.introduction, lang)}</p>
              <ButtonLink href={localePath(lang, "/about")} variant="outline" className="mt-7">
                {t.aboutCta}
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            </div>
            <div>
              <div data-reveal className="mb-4 flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-bold sm:text-2xl">{t.statsTitle}</h3>
                <Badge tone="amber">{dict.common.demoData}</Badge>
              </div>
              <StatGrid stats={village.stats} lang={lang} />
              <p className="mt-3 text-sm text-ink-soft">{t.statsNote}</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. Village development */}
      <Section aria-labelledby="development-title">
        <Container>
          <SectionHeader
            id="development-title"
            title={pick(h.developmentTitle, lang)}
            description={pick(h.developmentText, lang)}
            action={<Badge tone="amber">{dict.common.demoData}</Badge>}
          />
          <ul data-reveal-stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {developmentAreas.map((area) => (
              <li key={area.id}>
                <DevelopmentCard area={area} lang={lang} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 11. Government schemes */}
      <Section aria-labelledby="schemes-title" tone="subtle">
        <Container>
          <SectionHeader
            id="schemes-title"
            title={t.schemesTitle}
            description={t.schemesText}
            action={
              <ButtonLink href={localePath(lang, "/schemes")} variant="secondary">
                {t.allSchemes}
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            }
          />
          <ul data-reveal-stagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {featuredSchemes.map((scheme) => (
              <li key={scheme.id}>
                <SchemeCard scheme={scheme} lang={lang} dict={dict} compact />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 12. Latest notices */}
      <Section aria-labelledby="notices-title">
        <Container>
          <SectionHeader
            id="notices-title"
            title={t.latestNotices}
            action={
              <ButtonLink href={localePath(lang, "/notices")} variant="ghost" className="-ml-3 sm:ml-0">
                {t.viewAllNotices}
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            }
          />
          <ul data-reveal-stagger className="grid gap-4 lg:grid-cols-3">
            {latestNotices.map((notice) => (
              <li key={notice.id}>
                <NoticeItem notice={notice} dict={dict} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 13. Photo gallery (recent activities) */}
      <Section aria-labelledby="activities-title" tone="subtle">
        <Container>
          <SectionHeader
            id="activities-title"
            title={t.activitiesTitle}
            description={t.activitiesText}
            action={
              <ButtonLink href={localePath(lang, "/gallery")} variant="secondary">
                {t.viewGallery}
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            }
          />
          <ul data-reveal-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((item) => (
              <li key={item.id}>
                <Link
                  href={localePath(lang, "/gallery")}
                  className="lift group block h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-card shadow-[var(--shadow-card)] hover:border-brand-300"
                >
                  <span className="block overflow-hidden">
                    <Image
                      src={item.src}
                      alt={pick(item.alt, lang)}
                      width={item.width}
                      height={item.height}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                    />
                  </span>
                  <span className="block p-4 sm:p-5">
                    <span className="block text-sm text-ink-soft">{formatDate(item.date, lang)}</span>
                    <span className="mt-0.5 block text-lg font-bold leading-snug group-hover:text-brand-700">
                      {pick(item.title, lang)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-soft">{dict.gallery.demoNote}</p>
        </Container>
      </Section>

      {/* 14. Contact information */}
      <Section aria-labelledby="contact-title">
        <Container>
          <div
            data-reveal
            className="gradient-deep relative overflow-hidden rounded-[1.25rem] p-6 text-on-deep sm:p-10 lg:p-12"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 400 200"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full text-white opacity-[0.05]"
            >
              <path d="M0 120 C100 80 200 160 400 100 V200 H0Z" fill="currentColor" />
              <path d="M0 160 C120 120 260 190 400 150 V200 H0Z" fill="currentColor" />
            </svg>
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div>
                <h2 id="contact-title" className="text-[1.6rem] text-white sm:text-[2rem]">
                  {t.contactTitle}
                </h2>
                <p className="mt-2 text-lg text-on-deep-muted">{t.contactText}</p>
                <ul className="mt-7 grid gap-5 sm:grid-cols-3">
                  <li className="flex gap-3">
                    <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-on-deep-accent" />
                    <span>
                      <span className="block text-sm text-on-deep-muted">
                        {dict.contact.phone} ({dict.common.demo})
                      </span>
                      <span className="font-semibold">{contact.phone}</span>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-on-deep-accent" />
                    <span>
                      <span className="block text-sm text-on-deep-muted">{dict.contact.timings}</span>
                      <span className="font-semibold">{pick(contact.timings, lang)}</span>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-on-deep-accent" />
                    <span className="min-w-0">
                      <span className="block text-sm text-on-deep-muted">
                        {dict.contact.email} ({dict.common.demo})
                      </span>
                      <span className="font-semibold break-all">{contact.email}</span>
                    </span>
                  </li>
                </ul>
              </div>
              <ButtonLink href={localePath(lang, "/contact")} size="lg" variant="onDeep" className="group">
                {t.contactCta}
                <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
