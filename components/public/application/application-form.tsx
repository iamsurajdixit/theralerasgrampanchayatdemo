"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Controller, useForm, type FieldError, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Check, CircleCheck, FileText, Send } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/button";
import { Checkbox, Field, Select, TextArea, TextInput } from "@/components/ui/form-fields";
import { Callout, Card } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { localePath, pick } from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/dictionaries";
import { useI18n } from "@/lib/i18n/i18n-provider";
import { buildApplicationSchema, emptyApplicationValues, type ApplicationValues } from "@/lib/schemas/application";
import { cn } from "@/lib/utils/cn";
import type { ApplicationField, ApplicationFormConfig } from "@/types";
import { FileUpload } from "./file-upload";

type Step = "details" | "review" | "done";
const STEPS: Step[] = ["details", "review", "done"];

/** Random demo reference, clearly prefixed so it is never mistaken for a real one. */
function createDemoReference(code: string) {
  return `DEMO-${code}-${Math.floor(100000 + Math.random() * 900000)}`;
}

/**
 * Demo application flow: fill details → review → confirmation.
 * Nothing is sent anywhere; the "reference number" is generated in the browser
 * and clearly labelled as a demo.
 */
export function ApplicationForm({ config, serviceTitle }: { config: ApplicationFormConfig; serviceTitle: string }) {
  const { lang, dict } = useI18n();
  const t = dict.application;
  const toast = useToast();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<Step>("details");
  const [reference, setReference] = useState("");

  const schema = useMemo(() => buildApplicationSchema(config, t.errors), [config, t.errors]);
  const {
    register,
    control,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, submitCount, isValid },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(schema),
    defaultValues: emptyApplicationValues(config),
    mode: "onTouched",
  });

  const goTo = (next: Step) => {
    setStep(next);
    requestAnimationFrame(() => {
      headingRef.current?.focus();
      headingRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  };

  const submitDemo = () => {
    setReference(createDemoReference(config.code));
    toast({ title: t.toastSubmitted, tone: "success" });
    goTo("done");
  };

  // Validate, then move to the review step (handleSubmit is created inside the event handler).
  const onFormSubmit = (event: FormEvent<HTMLFormElement>) => handleSubmit(() => goTo("review"))(event);

  const startAgain = () => {
    reset(emptyApplicationValues(config));
    setReference("");
    goTo("details");
  };

  const stepIndex = STEPS.indexOf(step);
  const fieldLabels = {
    required: dict.common.required,
    optional: dict.common.optional,
  };

  return (
    <div>
      <Callout tone="warning" title={t.prototypeTitle} className="mb-6">
        {t.prototypeText}
      </Callout>

      {/* Step indicator */}
      <ol className="mb-6 grid grid-cols-3 gap-2" aria-label={interpolate(t.stepOf, { current: stepIndex + 1, total: STEPS.length })}>
        {STEPS.map((item, index) => {
          const done = index < stepIndex;
          const current = index === stepIndex;
          return (
            <li
              key={item}
              aria-current={current ? "step" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-2.5 py-2 text-sm font-semibold sm:px-3 sm:text-base",
                current && "border-primary bg-primary text-on-primary",
                done && "border-brand-200 bg-brand-50 text-brand-800",
                !current && !done && "border-line bg-card text-ink-soft",
              )}
            >
              <span
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full text-xs",
                  current ? "bg-card text-brand-800" : done ? "bg-primary text-on-primary" : "bg-surface-muted",
                )}
                aria-hidden="true"
              >
                {done ? <Check className="size-3.5" /> : index + 1}
              </span>
              <span className="min-w-0 leading-snug break-words">{t.steps[item]}</span>
            </li>
          );
        })}
      </ol>

      <h3 ref={headingRef} tabIndex={-1} className="mb-4 scroll-mt-24 text-2xl font-bold focus:outline-none">
        {step === "details" && serviceTitle}
        {step === "review" && t.reviewTitle}
        {step === "done" && t.successTitle}
      </h3>

      {/* Step 1: the form stays mounted (hidden) so values and files are kept while reviewing. */}
      <form noValidate onSubmit={onFormSubmit} hidden={step !== "details"} className="space-y-6">
        <FormSection title={t.applicantSection}>
          <Field label={t.fullName} hint={t.fullNameHint} error={errors.fullName?.message} required requiredLabel={fieldLabels.required}>
            {({ id, describedBy, invalid }) => (
              <TextInput id={id} autoComplete="name" aria-describedby={describedBy} aria-invalid={invalid} {...register("fullName")} />
            )}
          </Field>
          <Field label={t.mobile} hint={t.mobileHint} error={errors.mobile?.message} required requiredLabel={fieldLabels.required}>
            {({ id, describedBy, invalid }) => (
              <TextInput
                id={id}
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                aria-describedby={describedBy}
                aria-invalid={invalid}
                {...register("mobile")}
              />
            )}
          </Field>
          <Field label={t.address} hint={t.addressHint} error={errors.address?.message} required requiredLabel={fieldLabels.required}>
            {({ id, describedBy, invalid }) => (
              <TextArea id={id} rows={3} autoComplete="street-address" aria-describedby={describedBy} aria-invalid={invalid} {...register("address")} />
            )}
          </Field>
        </FormSection>

        <FormSection title={t.serviceSection}>
          {config.fields.map((field) => (
            <DynamicField
              key={field.name}
              field={field}
              error={(errors.details as Record<string, FieldError | undefined> | undefined)?.[field.name]?.message}
              registerProps={register(`details.${field.name}`)}
              labels={{ ...fieldLabels, select: t.selectPlaceholder }}
            />
          ))}
        </FormSection>

        <FormSection title={t.documentsSection}>
          {config.documents.map((doc) => (
            <Controller
              key={doc.id}
              control={control}
              name={`documents.${doc.id}`}
              render={({ field, fieldState }) => (
                <FileUpload
                  label={pick(doc.label, lang)}
                  required={doc.required}
                  file={field.value}
                  onChange={(file) => {
                    field.onChange(file);
                    field.onBlur();
                  }}
                  error={fieldState.error?.message}
                  labels={{ hint: t.uploadHint, choose: t.chooseFile, remove: t.removeFile, ...fieldLabels }}
                />
              )}
            />
          ))}
        </FormSection>

        <FormSection title={t.declarationSection}>
          <div>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-line bg-surface p-4">
              <Checkbox aria-invalid={!!errors.declaration} {...register("declaration")} />
              <span>{t.declaration}</span>
            </label>
            {errors.declaration && (
              <p role="alert" className="mt-2 text-sm font-medium text-danger-600">
                {errors.declaration.message}
              </p>
            )}
          </div>
        </FormSection>

        {submitCount > 0 && !isValid && (
          <p role="alert" className="rounded-lg border border-danger-200 bg-danger-50 p-3 font-medium text-danger-700">
            {t.fixErrors}
          </p>
        )}

        <div className="flex justify-end">
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            {t.reviewButton}
            <ArrowRight aria-hidden="true" className="size-5" />
          </Button>
        </div>
      </form>

      {/* Step 2: review */}
      {step === "review" && (
        <ReviewStep values={getValues()} config={config} onEdit={() => goTo("details")} onSubmit={submitDemo} />
      )}

      {/* Step 3: confirmation */}
      {step === "done" && (
        <Card className="p-6 text-center sm:p-8">
          <CircleCheck aria-hidden="true" className="mx-auto size-14 text-brand-600" />
          <p className="mt-4 text-ink-muted">{t.successText}</p>
          <div className="mx-auto mt-5 max-w-sm rounded-lg border border-dashed border-brand-300 bg-brand-50 p-4">
            <p className="text-sm font-semibold text-brand-800">{t.referenceLabel}</p>
            <p className="mt-1 font-mono text-xl font-bold tracking-wider">{reference}</p>
          </div>
          <p className="mt-5 font-medium">{t.successNext}</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button onClick={startAgain}>{t.startAgain}</Button>
            <Link href={localePath(lang, "/services")} className={buttonClasses({ variant: "outline" })}>
              {dict.services.backToServices}
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="rounded-[var(--radius-card)] border border-line bg-card p-4 shadow-[var(--shadow-card)] sm:p-6">
      <legend className="float-left mb-4 w-full text-lg font-bold">{title}</legend>
      <div className="clear-both space-y-5">{children}</div>
    </fieldset>
  );
}

function DynamicField({
  field,
  error,
  registerProps,
  labels,
}: {
  field: ApplicationField;
  error?: string;
  registerProps: UseFormRegisterReturn;
  labels: { required: string; optional: string; select: string };
}) {
  const { lang } = useI18n();
  return (
    <Field
      label={pick(field.label, lang)}
      hint={field.hint ? pick(field.hint, lang) : undefined}
      error={error}
      required={field.required}
      requiredLabel={labels.required}
      optionalLabel={labels.optional}
    >
      {({ id, describedBy, invalid }) => {
        const common = { id, "aria-describedby": describedBy, "aria-invalid": invalid, ...registerProps };
        switch (field.type) {
          case "textarea":
            return <TextArea rows={3} {...common} />;
          case "select":
            return (
              <Select {...common}>
                <option value="">{labels.select}</option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {pick(option.label, lang)}
                  </option>
                ))}
              </Select>
            );
          case "date":
            return <TextInput type="date" {...common} />;
          case "number":
            return <TextInput type="text" inputMode="numeric" {...common} />;
          default:
            return <TextInput type="text" {...common} />;
        }
      }}
    </Field>
  );
}

function ReviewStep({
  values,
  config,
  onEdit,
  onSubmit,
}: {
  values: ApplicationValues;
  config: ApplicationFormConfig;
  onEdit: () => void;
  onSubmit: () => void;
}) {
  const { lang, dict } = useI18n();
  const t = dict.application;

  const displayValue = (field: ApplicationField) => {
    const raw = values.details[field.name];
    if (!raw) return t.notProvided;
    if (field.type === "select") {
      const option = field.options?.find((item) => item.value === raw);
      return option ? pick(option.label, lang) : raw;
    }
    return raw;
  };

  return (
    <div className="space-y-6">
      <p className="text-ink-muted">{t.reviewText}</p>

      <ReviewCard title={t.applicantSection}>
        <ReviewRow label={t.fullName} value={values.fullName} />
        <ReviewRow label={t.mobile} value={values.mobile} />
        <ReviewRow label={t.address} value={values.address} />
      </ReviewCard>

      <ReviewCard title={t.serviceSection}>
        {config.fields.map((field) => (
          <ReviewRow key={field.name} label={pick(field.label, lang)} value={displayValue(field)} />
        ))}
      </ReviewCard>

      <ReviewCard title={t.documentsSection}>
        {config.documents.map((doc) => {
          const file = values.documents[doc.id];
          return (
            <ReviewRow
              key={doc.id}
              label={pick(doc.label, lang)}
              value={
                file ? (
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <FileText aria-hidden="true" className="size-4 shrink-0 text-brand-600" />
                    <span className="break-all">{file.name}</span>
                  </span>
                ) : (
                  t.notProvided
                )
              }
            />
          );
        })}
      </ReviewCard>

      <p className="flex items-center gap-2 font-medium text-brand-800">
        <CircleCheck aria-hidden="true" className="size-5" />
        {t.declarationAccepted}
      </p>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button variant="outline" size="lg" onClick={onEdit}>
          <ArrowLeft aria-hidden="true" className="size-5" />
          {t.editButton}
        </Button>
        <Button size="lg" onClick={onSubmit}>
          <Send aria-hidden="true" className="size-5" />
          {t.submitButton}
        </Button>
      </div>
    </div>
  );
}

function ReviewCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="p-4 sm:p-6">
      <h4 className="mb-3 text-lg font-bold">{title}</h4>
      <dl className="divide-y divide-line">{children}</dl>
    </Card>
  );
}

function ReviewRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="grid gap-1 py-2.5 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-4">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="min-w-0 font-medium break-words">{value}</dd>
    </div>
  );
}
