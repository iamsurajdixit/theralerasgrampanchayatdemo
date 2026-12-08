"use client";

import { useId, useRef } from "react";
import { FileText, Trash, Upload } from "lucide-react";
import { BlobImage } from "@/components/ui/blob-image";
import { Button } from "@/components/ui/button";
import { formatFileSize } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

interface FileUploadProps {
  label: string;
  required: boolean;
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  labels: { hint: string; choose: string; remove: string; required: string; optional: string };
}

/** Document picker with a local preview. Files never leave the browser. */
export function FileUpload({ label, required, file, onChange, error, labels }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  const remove = () => {
    onChange(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border p-4",
        error ? "border-danger-600 bg-danger-50/40" : "border-line bg-surface",
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <label htmlFor={id} className="font-semibold">
            {label}
            {required ? (
              <>
                <span className="ml-1 text-danger-600" aria-hidden="true">
                  *
                </span>
                <span className="sr-only"> ({labels.required})</span>
              </>
            ) : (
              <span className="ml-1.5 text-sm font-normal text-ink-soft">({labels.optional})</span>
            )}
          </label>
          <p id={hintId} className="text-sm text-ink-soft">
            {labels.hint}
          </p>
        </div>
        <div className="shrink-0">
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
            className="peer sr-only"
            aria-describedby={error ? `${hintId} ${errorId}` : hintId}
            aria-invalid={!!error}
            onChange={(event) => onChange(event.target.files?.[0] ?? null)}
          />
          <span
            aria-hidden="true"
            onClick={() => inputRef.current?.click()}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] border border-brand-200 bg-card px-4 font-semibold text-brand-800 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:bg-brand-50"
          >
            <Upload className="size-4" />
            {labels.choose}
          </span>
        </div>
      </div>

      {file && (
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-line bg-card p-2.5">
          {file.type.startsWith("image/") ? (
            <BlobImage file={file} alt="" className="size-14 shrink-0 rounded-md object-cover" />
          ) : (
            <span className="grid size-14 shrink-0 place-items-center rounded-md bg-brand-50 text-brand-700">
              <FileText aria-hidden="true" className="size-6" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{file.name}</p>
            <p className="text-sm text-ink-soft">{formatFileSize(file.size)}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={remove} aria-label={`${labels.remove}: ${file.name}`}>
            <Trash aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">{labels.remove}</span>
          </Button>
        </div>
      )}

      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm font-medium text-danger-600">
          {error}
        </p>
      )}
    </div>
  );
}
