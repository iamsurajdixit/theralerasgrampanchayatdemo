"use client";

import { useId } from "react";
import { Search, X } from "lucide-react";
import { controlClasses } from "@/components/ui/form-fields";
import { cn } from "@/lib/utils/cn";

export function SearchBox({
  label,
  placeholder,
  value,
  onChange,
  clearLabel,
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  clearLabel: string;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-ink-soft" />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={cn(controlClasses, "pl-11", value && "pr-12")}
          autoComplete="off"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-1/2 right-1 grid size-10 -translate-y-1/2 place-items-center rounded-md text-ink-soft hover:bg-subtle hover:text-ink"
            aria-label={clearLabel}
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        )}
      </div>
    </div>
  );
}

export function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const labelId = useId();
  return (
    <div>
      <p id={labelId} className="mb-1.5 font-semibold">
        {label}
      </p>
      <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full border px-4 text-[0.95rem] font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97]",
                active
                  ? "border-primary bg-primary text-on-primary shadow-sm"
                  : "border-line-strong bg-card text-ink-muted hover:border-brand-400 hover:bg-brand-50 hover:text-brand-800",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Case-insensitive match of a query against several strings. */
export function matchesQuery(query: string, ...values: string[]): boolean {
  const q = query.trim().toLocaleLowerCase();
  if (!q) return true;
  return values.some((value) => value.toLocaleLowerCase().includes(q));
}
