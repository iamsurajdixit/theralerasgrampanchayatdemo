"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/primitives";
import { interpolate } from "@/lib/i18n/dictionaries";
import { useI18n } from "@/lib/i18n/i18n-provider";
import type { NoticeCategory } from "@/types";
import { ChipGroup, matchesQuery, SearchBox } from "./filters";
import { NoticeItem, type NoticeListEntry } from "./notice-item";

type CategoryFilter = NoticeCategory | "all";

export function NoticeBrowser({ notices }: { notices: NoticeListEntry[] }) {
  const { dict } = useI18n();
  const t = dict.notices;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const categories = Object.keys(t.categories) as NoticeCategory[];
  const results = notices.filter(
    (notice) => (category === "all" || notice.category === category) && matchesQuery(query, notice.title, notice.summary),
  );

  return (
    <div>
      <div className="grid gap-5 rounded-[var(--radius-card)] border border-line bg-card p-4 shadow-[var(--shadow-card)] sm:p-5 lg:grid-cols-[minmax(0,20rem)_1fr] lg:items-start">
        <SearchBox
          label={t.searchLabel}
          placeholder={t.searchPlaceholder}
          value={query}
          onChange={setQuery}
          clearLabel={dict.common.clearFilters}
        />
        <ChipGroup<CategoryFilter>
          label={t.categoryLabel}
          value={category}
          onChange={setCategory}
          options={[{ value: "all", label: dict.common.all }, ...categories.map((value) => ({ value, label: t.categories[value] }))]}
        />
      </div>

      <p className="mt-6 mb-4 font-medium text-ink-muted" aria-live="polite">
        {interpolate(t.resultsCount, { count: results.length })}
      </p>

      {results.length > 0 ? (
        <ul className="space-y-4">
          {results.map((notice) => (
            <li key={notice.id}>
              <NoticeItem notice={notice} dict={dict} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              {dict.common.clearFilters}
            </Button>
          }
        >
          {dict.common.noResults}
        </EmptyState>
      )}
    </div>
  );
}
