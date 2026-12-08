"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export const controlClasses =
  "block w-full min-w-0 rounded-[var(--radius-control)] border border-line-strong bg-card px-3.5 py-2.5 text-base text-ink placeholder:text-ink-soft min-h-12 transition-[border-color,box-shadow] duration-150 hover:border-brand-300 focus:border-brand-500 focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-brand-500/40 aria-[invalid=true]:border-danger-600 disabled:bg-subtle";

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  requiredLabel?: string;
  optionalLabel?: string;
  className?: string;
  children: (ids: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
}

/**
 * Accessible wrapper for a form control: renders the label, hint and error
 * and wires them up with aria attributes. Uses useId so IDs stay unique even
 * when Next.js keeps previous pages mounted (Activity).
 */
export function Field({ label, hint, error, required, requiredLabel, optionalLabel, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="font-semibold text-ink">
        {label}
        {required && requiredLabel && (
          <span className="ml-1 text-danger-600" aria-hidden="true">
            *
          </span>
        )}
        {required && requiredLabel && <span className="sr-only"> ({requiredLabel})</span>}
        {!required && optionalLabel && <span className="ml-1.5 text-sm font-normal text-ink-soft">({optionalLabel})</span>}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-ink-soft">
          {hint}
        </p>
      )}
      {children({ id, describedBy, invalid: !!error })}
      {error && (
        <p id={errorId} className="text-sm font-medium text-danger-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClasses, className)} {...props} />;
}

export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(controlClasses, "min-h-28", className)} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn(controlClasses, "pr-10", className)} {...props} />;
}

export function Checkbox({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      type="checkbox"
      className={cn("mt-1 size-5 shrink-0 rounded border-line-strong accent-[var(--c-primary)]", className)}
      {...props}
    />
  );
}
