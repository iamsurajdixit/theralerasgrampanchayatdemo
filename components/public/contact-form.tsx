"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Select, TextArea, TextInput } from "@/components/ui/form-fields";
import { useToast } from "@/components/ui/toast";
import { useI18n } from "@/lib/i18n/i18n-provider";
import { buildContactSchema, contactSubjects, type ContactValues } from "@/lib/schemas/contact";

const emptyValues = { name: "", mobile: "", subject: "" as ContactValues["subject"], message: "" };

/** Frontend-only contact form: validates input, then shows a demo toast. */
export function ContactForm() {
  const { dict } = useI18n();
  const t = dict.contact;
  const toast = useToast();
  const schema = useMemo(() => buildContactSchema(dict), [dict]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(schema), defaultValues: emptyValues, mode: "onTouched" });

  const onSubmit = () => {
    toast({ title: t.sentTitle, description: t.sentText, tone: "success" });
    reset(emptyValues);
  };

  const req = dict.common.required;

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Field label={t.name} error={errors.name?.message} required requiredLabel={req}>
        {({ id, describedBy, invalid }) => (
          <TextInput id={id} autoComplete="name" aria-describedby={describedBy} aria-invalid={invalid} {...register("name")} />
        )}
      </Field>
      <Field label={t.mobile} hint={dict.application.mobileHint} error={errors.mobile?.message} required requiredLabel={req}>
        {({ id, describedBy, invalid }) => (
          <TextInput
            id={id}
            type="tel"
            inputMode="numeric"
            maxLength={10}
            autoComplete="tel-national"
            aria-describedby={describedBy}
            aria-invalid={invalid}
            {...register("mobile")}
          />
        )}
      </Field>
      <Field label={t.subject} error={errors.subject?.message} required requiredLabel={req}>
        {({ id, describedBy, invalid }) => (
          <Select id={id} aria-describedby={describedBy} aria-invalid={invalid} {...register("subject")}>
            <option value="">{dict.application.selectPlaceholder}</option>
            {contactSubjects.map((subject) => (
              <option key={subject} value={subject}>
                {t.subjects[subject]}
              </option>
            ))}
          </Select>
        )}
      </Field>
      <Field label={t.message} hint={t.messageHint} error={errors.message?.message} required requiredLabel={req}>
        {({ id, describedBy, invalid }) => (
          <TextArea id={id} rows={5} aria-describedby={describedBy} aria-invalid={invalid} {...register("message")} />
        )}
      </Field>
      <p className="text-sm text-ink-soft">{t.formDemo}</p>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        <Send aria-hidden="true" className="size-5" />
        {t.send}
      </Button>
    </form>
  );
}
