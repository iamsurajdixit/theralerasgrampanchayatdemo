"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ExternalLink, Eye, EyeOff, Pencil, Plus, Trash } from "lucide-react";
import { SearchBox, matchesQuery } from "@/components/public/filters";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Checkbox, Field, Select, TextArea, TextInput } from "@/components/ui/form-fields";
import { Badge, Card, EmptyState } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { en } from "@/lib/i18n/dictionaries/en";
import { schemeCategories, schemeLevels, schemeSchema, type SchemeFormValues } from "@/lib/schemas/admin";
import type { Scheme } from "@/types";
import { useAdmin } from "./admin-data-provider";
import { AdminPageHeader, DemoNote } from "./admin-ui";

const labels = en.schemes;

export function SchemesManager() {
  const { schemes, update, logActivity } = useAdmin();
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Scheme | "new" | null>(null);
  const [deleting, setDeleting] = useState<Scheme | null>(null);

  const results = schemes.filter((scheme) => matchesQuery(query, scheme.title.en, scheme.title.mr));

  const save = (values: SchemeFormValues) => {
    const existing = editing !== "new" ? editing : null;
    const scheme: Scheme = {
      id: existing?.id ?? `scheme-${Date.now()}`,
      level: values.level,
      category: values.category,
      title: { mr: values.titleMr, en: values.titleEn },
      description: { mr: values.descriptionMr, en: values.descriptionEn },
      eligibility: { mr: values.eligibilityMr, en: values.eligibilityEn },
      documents: existing?.documents ?? [],
      officialUrl: values.officialUrl,
      visible: values.visible,
      featured: existing?.featured,
    };
    update("schemes", (list) => (existing ? list.map((item) => (item.id === existing.id ? scheme : item)) : [scheme, ...list]));
    logActivity(`Scheme “${scheme.title.en}” ${existing ? "updated" : "added"}`, "success");
    toast({ title: existing ? "Scheme updated" : "Scheme added", description: "Saved in this browser tab only (demo)." });
    setEditing(null);
  };

  const toggleVisible = (scheme: Scheme) => {
    update("schemes", (list) => list.map((item) => (item.id === scheme.id ? { ...item, visible: !item.visible } : item)));
    toast({ title: scheme.visible ? "Scheme hidden from website" : "Scheme shown on website", description: "Demo only." });
  };

  const confirmDelete = () => {
    if (!deleting) return;
    update("schemes", (list) => list.filter((item) => item.id !== deleting.id));
    logActivity(`Scheme “${deleting.title.en}” removed`, "danger");
    toast({ title: "Scheme removed", tone: "info" });
    setDeleting(null);
  };

  return (
    <>
      <AdminPageHeader
        title="Schemes"
        description="Manage the government scheme information shown to villagers."
        actions={
          <Button onClick={() => setEditing("new")}>
            <Plus aria-hidden="true" className="size-5" />
            Add scheme
          </Button>
        }
      />
      <DemoNote>Always copy eligibility and documents from the official scheme website. Changes are kept in this tab only.</DemoNote>

      <Card className="mb-5 p-4 sm:p-5">
        <SearchBox label="Search schemes" value={query} onChange={setQuery} clearLabel="Clear search" placeholder="Scheme name" />
      </Card>

      {results.length === 0 ? (
        <EmptyState>No schemes found.</EmptyState>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {results.map((scheme) => (
            <li key={scheme.id}>
              <Card className="flex h-full flex-col p-5">
                <div className="flex flex-wrap gap-2">
                  <Badge tone={scheme.level === "state" ? "amber" : "blue"}>{labels.levels[scheme.level]}</Badge>
                  <Badge tone="green">{labels.categories[scheme.category]}</Badge>
                  {!scheme.visible && <Badge tone="gray">Hidden</Badge>}
                </div>
                <p className="mt-2 text-lg font-bold">{scheme.title.en}</p>
                <p lang="mr" className="text-ink-muted">
                  {scheme.title.mr}
                </p>
                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm break-all text-brand-700 hover:underline"
                >
                  {scheme.officialUrl}
                  <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  <Button size="sm" variant="outline" onClick={() => setEditing(scheme)}>
                    <Pencil aria-hidden="true" className="size-4" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => toggleVisible(scheme)}>
                    {scheme.visible ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
                    {scheme.visible ? "Hide" : "Show"}
                  </Button>
                  <Button size="sm" variant="ghost" className="text-danger-600 hover:bg-danger-50" onClick={() => setDeleting(scheme)}>
                    <Trash aria-hidden="true" className="size-4" />
                    Remove
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {editing !== null && <SchemeFormDialog scheme={editing === "new" ? null : editing} onClose={() => setEditing(null)} onSave={save} />}

      <Dialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title="Remove this scheme?"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Remove scheme
            </Button>
          </>
        }
      >
        <p>&ldquo;{deleting?.title.en}&rdquo; will be removed from the list (demo — reload to restore).</p>
      </Dialog>
    </>
  );
}

function SchemeFormDialog({ scheme, onClose, onSave }: { scheme: Scheme | null; onClose: () => void; onSave: (values: SchemeFormValues) => void }) {
  const formId = useId();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SchemeFormValues>({
    resolver: zodResolver(schemeSchema),
    defaultValues: {
      titleMr: scheme?.title.mr ?? "",
      titleEn: scheme?.title.en ?? "",
      descriptionMr: scheme?.description.mr ?? "",
      descriptionEn: scheme?.description.en ?? "",
      eligibilityMr: scheme?.eligibility.mr ?? "",
      eligibilityEn: scheme?.eligibility.en ?? "",
      level: scheme?.level ?? "state",
      category: scheme?.category ?? "rural-development",
      officialUrl: scheme?.officialUrl ?? "https://",
      visible: scheme?.visible ?? true,
    },
  });

  return (
    <Dialog
      open
      onClose={onClose}
      title={scheme ? "Edit scheme" : "Add scheme"}
      size="xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form={formId}>
            Save scheme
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
          <Field label="Description (Marathi)" error={errors.descriptionMr?.message}>
            {(a) => <TextArea lang="mr" rows={3} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("descriptionMr")} />}
          </Field>
          <Field label="Description (English)" error={errors.descriptionEn?.message}>
            {(a) => <TextArea rows={3} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("descriptionEn")} />}
          </Field>
          <Field label="Eligibility summary (Marathi)" error={errors.eligibilityMr?.message}>
            {(a) => <TextArea lang="mr" rows={3} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("eligibilityMr")} />}
          </Field>
          <Field label="Eligibility summary (English)" error={errors.eligibilityEn?.message}>
            {(a) => <TextArea rows={3} id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("eligibilityEn")} />}
          </Field>
          <Field label="Government" error={errors.level?.message}>
            {(a) => (
              <Select id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("level")}>
                {schemeLevels.map((value) => (
                  <option key={value} value={value}>
                    {labels.levels[value]}
                  </option>
                ))}
              </Select>
            )}
          </Field>
          <Field label="Category" error={errors.category?.message}>
            {(a) => (
              <Select id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("category")}>
                {schemeCategories.map((value) => (
                  <option key={value} value={value}>
                    {labels.categories[value]}
                  </option>
                ))}
              </Select>
            )}
          </Field>
          <Field label="Official website link" error={errors.officialUrl?.message} className="md:col-span-2">
            {(a) => <TextInput type="url" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("officialUrl")} />}
          </Field>
        </div>
        <label className="flex items-start gap-3">
          <Checkbox {...register("visible")} />
          <span>Show this scheme on the public website</span>
        </label>
      </form>
    </Dialog>
  );
}
