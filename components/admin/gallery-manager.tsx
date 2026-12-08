"use client";

import Image from "next/image";
import { useId, useRef, useState, type DragEvent } from "react";
import { ImagePlus, Trash, Upload } from "lucide-react";
import { BlobImage } from "@/components/ui/blob-image";
import { Button } from "@/components/ui/button";
import { Select, TextInput } from "@/components/ui/form-fields";
import { Badge, Card, EmptyState } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { en } from "@/lib/i18n/dictionaries/en";
import { formatFileSize } from "@/lib/utils/format";
import type { GalleryCategory } from "@/types";
import { todayIso, useAdmin, type AdminGalleryItem } from "./admin-data-provider";
import { AdminPageHeader, adminDate, DemoNote } from "./admin-ui";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const categoryLabels = en.gallery.categories;
const categories = Object.keys(categoryLabels) as GalleryCategory[];

interface PendingUpload {
  id: string;
  file: File;
  title: string;
  category: GalleryCategory;
}

export function GalleryManager() {
  const { gallery, update, logActivity } = useAdmin();
  const toast = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const [pending, setPending] = useState<PendingUpload[]>([]);
  const [dragging, setDragging] = useState(false);

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const accepted: PendingUpload[] = [];
    let rejected = 0;
    Array.from(files).forEach((file, index) => {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > MAX_IMAGE_SIZE) {
        rejected += 1;
        return;
      }
      accepted.push({
        id: `upload-${Date.now()}-${index}`,
        file,
        title: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
        category: "development",
      });
    });
    setPending((current) => [...current, ...accepted]);
    if (rejected > 0) {
      toast({ title: `${rejected} file(s) skipped`, description: "Use JPG, PNG or WebP images under 5 MB.", tone: "error" });
    }
    if (inputRef.current) inputRef.current.value = "";
  };

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  };

  const editPending = (id: string, patch: Partial<PendingUpload>) => {
    setPending((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const addToGallery = () => {
    const items: AdminGalleryItem[] = pending.map((item) => ({
      id: item.id,
      file: item.file,
      title: item.title.trim() || item.file.name,
      category: item.category,
      date: todayIso(),
    }));
    update("gallery", (list) => [...items, ...list]);
    logActivity(`${items.length} photo(s) added to the gallery`, "success");
    toast({ title: `${items.length} photo(s) added`, description: "Stored only in this browser tab (demo)." });
    setPending([]);
  };

  const removeItem = (item: AdminGalleryItem) => {
    update("gallery", (list) => list.filter((entry) => entry.id !== item.id));
    toast({ title: "Photo removed", description: item.title, tone: "info" });
  };

  return (
    <>
      <AdminPageHeader title="Gallery" description="Upload photos with captions and remove old ones." />
      <DemoNote>Photos are previewed in your browser only. Nothing is uploaded; permanent storage comes with the backend.</DemoNote>

      <Card className="p-4 sm:p-6">
        <h2 className="text-lg font-bold">Upload photos</h2>
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`mt-4 rounded-[var(--radius-card)] border-2 border-dashed p-6 text-center transition-colors ${
            dragging ? "border-brand-500 bg-brand-50" : "border-line-strong bg-surface"
          }`}
        >
          <ImagePlus aria-hidden="true" className="mx-auto size-10 text-brand-600" />
          <p className="mt-2 font-semibold">Drag photos here, or choose files</p>
          <p className="text-sm text-ink-soft">JPG, PNG or WebP · up to 5 MB each</p>
          <input
            ref={inputRef}
            id={inputId}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => addFiles(event.target.files)}
          />
          <Button variant="secondary" className="mt-4" onClick={() => inputRef.current?.click()}>
            <Upload aria-hidden="true" className="size-4" />
            Choose photos
          </Button>
        </div>

        {pending.length > 0 && (
          <div className="mt-6">
            <h3 className="font-bold">Ready to add ({pending.length})</h3>
            <ul className="mt-3 space-y-3">
              {pending.map((item) => (
                <li key={item.id} className="flex flex-col gap-3 rounded-lg border border-line p-3 sm:flex-row sm:items-center">
                  <BlobImage file={item.file} alt={`Preview of ${item.file.name}`} className="h-28 w-full rounded-md object-cover sm:h-20 sm:w-28" />
                  <div className="grid flex-1 gap-2 sm:grid-cols-2">
                    <label className="flex flex-col gap-1 text-sm font-semibold">
                      Caption
                      <TextInput value={item.title} onChange={(event) => editPending(item.id, { title: event.target.value })} />
                    </label>
                    <label className="flex flex-col gap-1 text-sm font-semibold">
                      Album
                      <Select value={item.category} onChange={(event) => editPending(item.id, { category: event.target.value as GalleryCategory })}>
                        {categories.map((value) => (
                          <option key={value} value={value}>
                            {categoryLabels[value]}
                          </option>
                        ))}
                      </Select>
                    </label>
                    <p className="text-sm text-ink-soft sm:col-span-2">
                      {item.file.name} · {formatFileSize(item.file.size)}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-danger-600 hover:bg-danger-50"
                    onClick={() => setPending((current) => current.filter((entry) => entry.id !== item.id))}
                  >
                    <Trash aria-hidden="true" className="size-4" />
                    Remove<span className="sr-only"> {item.file.name}</span>
                  </Button>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <Button variant="outline" onClick={() => setPending([])}>
                Clear all
              </Button>
              <Button onClick={addToGallery}>Add {pending.length} photo(s) to gallery</Button>
            </div>
          </div>
        )}
      </Card>

      <h2 className="mt-8 mb-4 text-xl font-bold">Current photos ({gallery.length})</h2>
      {gallery.length === 0 ? (
        <EmptyState>No photos yet.</EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <li key={item.id}>
              <Card className="overflow-hidden">
                {item.file ? (
                  <BlobImage file={item.file} alt={item.title} className="aspect-[4/3] w-full object-cover" />
                ) : (
                  item.src && (
                    <Image src={item.src} alt={item.title} width={800} height={600} className="aspect-[4/3] w-full object-cover" />
                  )
                )}
                <div className="flex items-start justify-between gap-2 p-4">
                  <div className="min-w-0">
                    <p className="font-semibold">{item.title}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <Badge tone="green">{categoryLabels[item.category]}</Badge>
                      {item.file && <Badge tone="amber">New (local)</Badge>}
                      <span className="text-sm text-ink-soft">{adminDate(item.date)}</span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="shrink-0 text-danger-600 hover:bg-danger-50"
                    onClick={() => removeItem(item)}
                    aria-label={`Remove photo: ${item.title}`}
                  >
                    <Trash aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
