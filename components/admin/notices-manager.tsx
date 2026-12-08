"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Pencil, Plus, Send, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Checkbox, Field, Select, TextArea, TextInput } from "@/components/ui/form-fields";
import { Badge, Card, EmptyState } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { en } from "@/lib/i18n/dictionaries/en";
import { mr } from "@/lib/i18n/dictionaries/mr";
import type { Locale } from "@/lib/i18n/config";
import { noticeCategories, noticeSchema, type NoticeFormValues } from "@/lib/schemas/admin";
import { cn } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/format";
import type { Notice } from "@/types";
import { todayIso, useAdmin } from "./admin-data-provider";
import { AdminPageHeader, adminDate, DemoNote } from "./admin-ui";

type Filter = "all" | "published" | "draft";
const categoryLabels = en.notices.categories;

export function NoticesManager() {
  const { notices, update, logActivity } = useAdmin();
  const toast = useToast();
  const [filter, setFilter] = useState<Filter>("all");
  const [editing, setEditing] = useState<Notice | "new" | null>(null);
  const [deleting, setDeleting] = useState<Notice | null>(null);
  const [previewing, setPreviewing] = useState<Notice | null>(null);

  const results = notices.filter((notice) => filter === "all" || (filter === "published" ? notice.published : !notice.published));

  const save = (values: NoticeFormValues) => {
    const existing = editing !== "new" ? editing : null;
    const notice: Notice = {
      id: existing?.id ?? `notice-${Date.now()}`,
      category: values.category,
      title: { mr: values.titleMr, en: values.titleEn },
      summary: { mr: values.summaryMr, en: values.summaryEn },
      body: { mr: values.bodyMr, en: values.bodyEn },
      publishedOn: values.publishedOn,
      important: values.important,
      published: values.published,
    };
    update("notices", (list) =>
      (existing ? list.map((item) => (item.id === existing.id ? notice : item)) : [notice, ...list]).sort((a, b) =>
        b.publishedOn.localeCompare(a.publishedOn),
      ),
    );
    logActivity(`Notice “${notice.title.en}” ${existing ? "updated" : "added"}`, "success");
    toast({ title: existing ? "Notice updated" : "Notice added", description: "Saved in this browser tab only (demo)." });
    setEditing(null);
  };

  const togglePublish = (notice: Notice) => {
    update("notices", (list) => list.map((item) => (item.id === notice.id ? { ...item, published: !item.published } : item)));
    logActivity(`Notice “${notice.title.en}” ${notice.published ? "unpublished" : "published"}`, notice.published ? "warning" : "success");
    toast({ title: notice.published ? "Notice unpublished" : "Notice published", description: "Demo — the public site is not changed." });
  };

  const confirmDelete = () => {
    if (!deleting) return;
    update("notices", (list) => list.filter((item) => item.id !== deleting.id));
    logActivity(`Notice “${deleting.title.en}” deleted`, "danger");
    toast({ title: "Notice deleted", tone: "info" });
    setDeleting(null);
  };

  const counts = {
    all: notices.length,
    published: notices.filter((item) => item.published).length,
    draft: notices.filter((item) => !item.published).length,
  };

  return (
    <>
      <AdminPageHeader
        title="Notices"
        description="Add, edit, publish and remove notices in Marathi and English."
        actions={
          <Button onClick={() => setEditing("new")}>
            <Plus aria-hidden="true" className="size-5" />
            Add notice
          </Button>
        }
      />
      <DemoNote>Changes here are kept only in this browser tab and do not change the public website yet.</DemoNote>

      <div role="group" aria-label="Filter notices" className="mb-5 flex flex-wrap gap-2">
        {(["all", "published", "draft"] as Filter[]).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={cn(
              "min-h-11 rounded-full border px-4 font-semibold capitalize",
              filter === value ? "border-primary bg-primary text-on-primary" : "border-line-strong bg-card text-ink-muted hover:border-brand-400",
            )}
          >
            {value === "draft" ? "Drafts" : value} ({counts[value]})
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState action={<Button onClick={() => setEditing("new")}>Add notice</Button>}>No notices in this list.</EmptyState>
      ) : (
        <ul className="space-y-3">
          {results.map((notice) => (
            <li key={notice.id}>
              <Card className="p-4 sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {notice.published ? <Badge tone="green">Published</Badge> : <Badge tone="gray">Draft</Badge>}
                      {notice.important && <Badge tone="amber">Important</Badge>}
                      <Badge tone="blue">{categoryLabels[notice.category]}</Badge>
                      <span className="text-sm text-ink-soft">{adminDate(notice.publishedOn)}</span>
                    </div>
                    <p className="mt-2 text-lg font-bold">{notice.title.en}</p>
                    <p lang="mr" className="text-ink-muted">
                      {notice.title.mr}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => setPreviewing(notice)}>
                      <Eye aria-hidden="true" className="size-4" />
                      Preview
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setEditing(notice)}>
                      <Pencil aria-hidden="true" className="size-4" />
                      Edit
                    </Button>
                    <Button size="sm" variant={notice.published ? "outline" : "secondary"} onClick={() => togglePublish(notice)}>
                      {notice.published ? <EyeOff aria-hidden="true" className="size-4" /> : <Send aria-hidden="true" className="size-4" />}
                      {notice.published ? "Unpublish" : "Publish"}
                    </Button>
                    <Button size="sm" variant="ghost" className="text-danger-600 hover:bg-danger-50" onClick={() => setDeleting(notice)}>
                      <Trash aria-hidden="true" className="size-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {editing !== null && (
        <NoticeFormDialog notice={editing === "new" ? null : editing} onClose={() => setEditing(null)} onSave={save} />
      )}

      <Dialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title="Delete this notice?"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              <Trash aria-hidden="true" className="size-4" />
              Delete notice
            </Button>
          </>
        }
      >
        <p>
          &ldquo;{deleting?.title.en}&rdquo; will be removed from the list. In this demo you can restore it by reloading the
          page.
        </p>
      </Dialog>

      <NoticePreviewDialog notice={previewing} onClose={() => setPreviewing(null)} />
    </>
  );
}

function NoticeFormDialog({
  notice,
  onClose,
  onSave,
}: {
  notice: Notice | null;
  onClose: () => void;
  onSave: (values: NoticeFormValues) => void;
}) {
  const formId = useId();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NoticeFormValues>({
    resolver: zodResolver(noticeSchema),
    defaultValues: notice
      ? {
          titleMr: notice.title.mr,
          titleEn: notice.title.en,
          summaryMr: notice.summary.mr,
          summaryEn: notice.summary.en,
          bodyMr: notice.body.mr,
          bodyEn: notice.body.en,
          category: notice.category,
          publishedOn: notice.publishedOn,
          important: notice.important,
          published: notice.published,
        }
      : {
          titleMr: "",
          titleEn: "",
          summaryMr: "",
          summaryEn: "",
          bodyMr: "",
          bodyEn: "",
          category: "general",
          publishedOn: todayIso(),
          important: false,
          published: false,
        },
  });

  return (
    <Dialog
      open
      onClose={onClose}
      title={notice ? "Edit notice" : "Add notice"}
      description="Write the notice in both Marathi and English."
      size="xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form={formId}>
            Save notice
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={handleSubmit(onSave)} className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Title (Marathi)" error={errors.titleMr?.message}>
            {(a) => <TextInput lang="mr" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("titleMr")} />}
          </Field>
          <Field label="Title (English)" error={errors.titleEn?.message}>
            {(a) => <TextInput id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("titleEn")} />}
          </Field>
          <Field label="Short summary (Marathi)" error={errors.summaryMr?.message}>
            {(a) => <TextArea lang="mr" rows={2} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("summaryMr")} />}
          </Field>
          <Field label="Short summary (English)" error={errors.summaryEn?.message}>
            {(a) => <TextArea rows={2} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("summaryEn")} />}
          </Field>
          <Field label="Notice text (Marathi)" hint="Leave an empty line between paragraphs" error={errors.bodyMr?.message}>
            {(a) => <TextArea lang="mr" rows={6} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("bodyMr")} />}
          </Field>
          <Field label="Notice text (English)" hint="Leave an empty line between paragraphs" error={errors.bodyEn?.message}>
            {(a) => <TextArea rows={6} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("bodyEn")} />}
          </Field>
          <Field label="Category" error={errors.category?.message}>
            {(a) => (
              <Select id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("category")}>
                {noticeCategories.map((value) => (
                  <option key={value} value={value}>
                    {categoryLabels[value]}
                  </option>
                ))}
              </Select>
            )}
          </Field>
          <Field label="Publication date" error={errors.publishedOn?.message}>
            {(a) => <TextInput type="date" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("publishedOn")} />}
          </Field>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          <label className="flex items-start gap-3">
            <Checkbox {...register("important")} />
            <span>Mark as important announcement</span>
          </label>
          <label className="flex items-start gap-3">
            <Checkbox {...register("published")} />
            <span>Publish now</span>
          </label>
        </div>
      </form>
    </Dialog>
  );
}

function NoticePreviewDialog({ notice, onClose }: { notice: Notice | null; onClose: () => void }) {
  const [lang, setLang] = useState<Locale>("mr");
  return (
    <Dialog open={notice !== null} onClose={onClose} title="Notice preview" description="How the notice will look on the website" size="lg">
      {notice && (
        <div>
          <div role="group" aria-label="Preview language" className="mb-4 inline-flex rounded-lg border border-line-strong p-0.5">
            {(["mr", "en"] as Locale[]).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={lang === value}
                onClick={() => setLang(value)}
                className={cn("min-h-10 rounded-md px-4 font-semibold", lang === value ? "bg-primary text-on-primary" : "text-ink-muted")}
              >
                {value === "mr" ? "मराठी" : "English"}
              </button>
            ))}
          </div>
          <article lang={lang} className="rounded-lg border border-line bg-surface p-5">
            <div className="flex flex-wrap gap-2">
              {notice.important && <Badge tone="amber">{(lang === "mr" ? mr : en).notices.important}</Badge>}
              <span className="text-sm text-ink-soft">{formatDate(notice.publishedOn, lang)}</span>
            </div>
            <h3 className="mt-2 text-2xl font-bold">{notice.title[lang]}</h3>
            <div className="mt-4 space-y-3">
              {notice.body[lang].split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      )}
    </Dialog>
  );
}
