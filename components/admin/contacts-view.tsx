"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MailOpen, Save, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, TextInput } from "@/components/ui/form-fields";
import { Badge, Card, EmptyState } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { officeContactSchema, type OfficeContactFormValues } from "@/lib/schemas/admin";
import { cn } from "@/lib/utils/cn";
import { useAdmin } from "./admin-data-provider";
import { AdminPageHeader, adminDate, DemoNote } from "./admin-ui";

export function ContactsView() {
  const [tab, setTab] = useState<"messages" | "office">("messages");
  const { messages } = useAdmin();
  const unread = messages.filter((message) => !message.read).length;

  return (
    <>
      <AdminPageHeader title="Contacts" description="Messages from the contact form and the office contact details." />
      <DemoNote>Messages are fictional examples. The public contact form does not send anything yet.</DemoNote>

      <div role="tablist" aria-label="Contacts sections" className="mb-5 inline-flex rounded-lg border border-line-strong bg-card p-0.5">
        {(
          [
            ["messages", `Messages${unread ? ` (${unread} new)` : ""}`],
            ["office", "Office details"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            id={`contacts-tab-${value}`}
            aria-selected={tab === value}
            aria-controls={`contacts-panel-${value}`}
            onClick={() => setTab(value)}
            className={cn("min-h-11 rounded-md px-4 font-semibold", tab === value ? "bg-primary text-on-primary" : "text-ink-muted hover:text-ink")}
          >
            {label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`contacts-panel-${tab}`} aria-labelledby={`contacts-tab-${tab}`}>
        {tab === "messages" ? <MessagesList /> : <OfficeDetailsForm />}
      </div>
    </>
  );
}

function MessagesList() {
  const { messages, update } = useAdmin();
  const toast = useToast();

  if (messages.length === 0) return <EmptyState>No messages.</EmptyState>;

  return (
    <ul className="space-y-3">
      {messages.map((message) => (
        <li key={message.id}>
          <Card className={cn("p-4 sm:p-5", !message.read && "border-brand-300")}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {!message.read && <Badge tone="green">New</Badge>}
                  <Badge tone="blue">{message.subject}</Badge>
                  <span className="text-sm text-ink-soft">{adminDate(message.receivedOn)}</span>
                </div>
                <p className="mt-2 font-semibold">
                  {message.name} <span className="font-normal text-ink-soft">· {message.mobile}</span>
                </p>
                <p className="mt-1 text-ink-muted">{message.message}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    update("messages", (list) => list.map((item) => (item.id === message.id ? { ...item, read: !item.read } : item)))
                  }
                >
                  {message.read ? <Mail aria-hidden="true" className="size-4" /> : <MailOpen aria-hidden="true" className="size-4" />}
                  {message.read ? "Mark unread" : "Mark read"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-danger-600 hover:bg-danger-50"
                  aria-label={`Delete message from ${message.name}`}
                  onClick={() => {
                    update("messages", (list) => list.filter((item) => item.id !== message.id));
                    toast({ title: "Message deleted", tone: "info" });
                  }}
                >
                  <Trash aria-hidden="true" className="size-4" />
                </Button>
              </div>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}

function OfficeDetailsForm() {
  const { contact, update, logActivity } = useAdmin();
  const toast = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<OfficeContactFormValues>({
    resolver: zodResolver(officeContactSchema),
    defaultValues: {
      phone: contact.phone,
      helpline: contact.helpline,
      email: contact.email,
      timingsMr: contact.timings.mr,
      timingsEn: contact.timings.en,
    },
  });

  const onSubmit = (values: OfficeContactFormValues) => {
    update("contact", (current) => ({
      ...current,
      phone: values.phone,
      helpline: values.helpline,
      email: values.email,
      timings: { mr: values.timingsMr, en: values.timingsEn },
    }));
    reset(values);
    logActivity("Office contact details updated", "success");
    toast({ title: "Office details saved", description: "Saved in this browser tab only (demo)." });
  };

  return (
    <Card className="p-4 sm:p-6">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid gap-5 md:grid-cols-3">
          <Field label="Office phone" error={errors.phone?.message}>
            {(a) => <TextInput type="tel" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("phone")} />}
          </Field>
          <Field label="Helpline" error={errors.helpline?.message}>
            {(a) => <TextInput type="tel" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("helpline")} />}
          </Field>
          <Field label="Email" error={errors.email?.message}>
            {(a) => <TextInput type="email" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("email")} />}
          </Field>
          <Field label="Office timings (Marathi)" error={errors.timingsMr?.message} className="md:col-span-3">
            {(a) => <TextInput lang="mr" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("timingsMr")} />}
          </Field>
          <Field label="Office timings (English)" error={errors.timingsEn?.message} className="md:col-span-3">
            {(a) => <TextInput id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("timingsEn")} />}
          </Field>
        </div>
        <div className="flex justify-end">
          <Button type="submit">
            <Save aria-hidden="true" className="size-5" />
            Save office details
          </Button>
        </div>
      </form>
    </Card>
  );
}
