import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Clock, Headset, Mail, MapPin, Phone, Siren, UserRound } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/public/contact-form";
import { MapPlaceholder } from "@/components/public/map-placeholder";
import { Callout, Card, Container } from "@/components/ui/primitives";
import { localePath, pick } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { getOfficeContact } from "@/lib/repositories";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, dict } = await getI18n();
  return pageMetadata({ lang, path: "/contact", title: dict.contact.metaTitle, description: dict.contact.metaDescription });
}

export default async function ContactPage() {
  const { lang, dict } = await getI18n();
  const contact = await getOfficeContact();
  const t = dict.contact;

  return (
    <>
      <PageHeader
        title={t.title}
        description={t.intro}
        breadcrumbLabel={dict.common.breadcrumb}
        breadcrumbs={[{ label: dict.nav.home, href: localePath(lang, "/") }, { label: t.title }]}
      />
      <Container className="py-10 sm:py-12">
        <Callout tone="warning" className="mb-8">
          {t.dummyNote}
        </Callout>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <Card className="p-5 sm:p-6">
              <h2 className="text-xl font-bold">{t.officeTitle}</h2>
              <dl className="mt-4 space-y-4">
                <ContactRow icon={<MapPin />} label={t.address} value={pick(contact.address, lang)} />
                <ContactRow icon={<Phone />} label={t.phone} value={contact.phone} />
                <ContactRow
                  icon={<UserRound />}
                  label={t.gramsevak}
                  value={
                    <>
                      {pick(contact.gramsevak.name, lang)}
                      <span className="block text-ink-muted">{contact.gramsevak.phone}</span>
                    </>
                  }
                />
                <ContactRow icon={<Mail />} label={t.email} value={<span className="break-all">{contact.email}</span>} />
                <ContactRow icon={<Clock />} label={t.timings} value={pick(contact.timings, lang)} />
                <ContactRow icon={<Headset />} label={t.helpline} value={contact.helpline} />
              </dl>
            </Card>

            <div className="flex gap-3 rounded-[var(--radius-card)] border border-danger-200 bg-danger-50 p-5">
              <Siren aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-danger-600" />
              <div>
                <h2 className="font-bold">{t.emergencyTitle}</h2>
                <p className="mt-1 text-ink-muted">{t.emergencyText}</p>
              </div>
            </div>

            <section aria-labelledby="map-heading">
              <h2 id="map-heading" className="mb-3 text-xl font-bold">
                {t.mapTitle}
              </h2>
              <MapPlaceholder label={t.mapPlaceholder} note={dict.about.mapNote} />
            </section>
          </div>

          <Card className="h-fit p-5 sm:p-6">
            <h2 className="text-xl font-bold">{t.formTitle}</h2>
            <p className="mt-1 mb-5 text-ink-muted">{t.formText}</p>
            <ContactForm />
          </Card>
        </div>
      </Container>
    </>
  );
}

function ContactRow({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700 [&_svg]:size-5">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-sm text-ink-soft">{label}</dt>
        <dd className="font-semibold">{value}</dd>
      </div>
    </div>
  );
}
