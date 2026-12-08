import { SearchX } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import { localePath } from "@/lib/i18n/config";
import { getI18n } from "@/lib/i18n/server";

export default async function NotFound() {
  const { lang, dict } = await getI18n();
  return (
    <Container className="py-20 text-center">
      <SearchX aria-hidden="true" className="mx-auto size-14 text-brand-600" />
      <h1 className="mt-4 text-3xl font-bold">{dict.notFound.title}</h1>
      <p className="mx-auto mt-3 max-w-md text-ink-muted">{dict.notFound.text}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href={localePath(lang, "/")}>{dict.notFound.home}</ButtonLink>
        <ButtonLink href={localePath(lang, "/services")} variant="outline">
          {dict.notFound.services}
        </ButtonLink>
      </div>
    </Container>
  );
}
