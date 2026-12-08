import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import { localePath, pick } from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/dictionaries";
import { getI18n } from "@/lib/i18n/server";
import { mainNav } from "@/lib/navigation";
import { getOfficeContact, getServices } from "@/lib/repositories";
import { siteConfig } from "@/lib/site";
import { Logo } from "./logo";

const linkClass =
  "inline-flex min-h-10 items-center py-1 text-on-deep-muted underline-offset-4 transition-colors hover:text-white hover:underline";

export async function SiteFooter() {
  const { lang, dict } = await getI18n();
  const [contact, services] = await Promise.all([getOfficeContact(), getServices()]);
  const popular = services.filter((service) => service.featured);

  return (
    <footer className="gradient-deep mt-auto text-on-deep print:hidden">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo lang={lang} dict={dict} inverted />
          <p className="mt-4 max-w-sm text-on-deep-muted">{dict.layout.footerAbout}</p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">{dict.layout.quickLinks}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 sm:grid-cols-1">
            {mainNav.map((item) => (
              <li key={item.key}>
                <Link href={localePath(lang, item.href)} className={linkClass}>
                  {dict.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">{dict.layout.servicesLinks}</h2>
          <ul className="mt-3">
            {popular.map((service) => (
              <li key={service.slug}>
                <Link href={localePath(lang, `/services/${service.slug}`)} className={linkClass}>
                  {pick(service.title, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">
            {dict.layout.contactUs} <span className="text-sm font-normal text-on-deep-muted">({dict.common.demo})</span>
          </h2>
          <ul className="mt-4 space-y-3 text-on-deep-muted">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-on-deep-accent" />
              <span>{pick(contact.address, lang)}</span>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-on-deep-accent" />
              <span>{contact.phone}</span>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-on-deep-accent" />
              <span className="break-all">{contact.email}</span>
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-on-deep-accent" />
              <span>{pick(contact.timings, lang)}</span>
            </li>
          </ul>
          <ButtonLink href={localePath(lang, "/contact")} variant="onDeep" className="mt-5 w-full sm:w-auto">
            {dict.home.contactCta}
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </Container>

      <div className="border-t border-deep-line">
        <Container className="py-6">
          <p className="max-w-4xl text-sm text-on-deep-muted">
            <strong className="text-white">{dict.layout.disclaimerTitle}:</strong> {dict.layout.disclaimer}
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-on-deep-muted sm:flex-row sm:items-center sm:justify-between">
            <p>{interpolate(dict.layout.copyright, { year: siteConfig.copyrightYear })}</p>
            <Link href="/admin/login" className="inline-flex min-h-10 items-center underline-offset-4 hover:text-white hover:underline">
              {dict.layout.adminLogin}
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
