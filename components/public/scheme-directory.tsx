"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/primitives";
import { interpolate } from "@/lib/i18n/dictionaries";
import { useI18n } from "@/lib/i18n/i18n-provider";
import type { Scheme, SchemeCategory, SchemeLevel } from "@/types";
import { ChipGroup, matchesQuery, SearchBox } from "./filters";
import { SchemeCard } from "./scheme-card";

type LevelFilter = SchemeLevel | "all";
type CategoryFilter = SchemeCategory | "all";

const categoryOrder: SchemeCategory[] = ["rural-development", "agriculture", "housing", "women-child", "health"];

export function SchemeDirectory({ schemes }: { schemes: Scheme[] }) {
  const { lang, dict } = useI18n();
  const t = dict.schemes;
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<LevelFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const results = schemes.filter(
    (scheme) =>
      (level === "all" || scheme.level === level) &&
      (category === "all" || scheme.category === category) &&
      matchesQuery(query, scheme.title.mr, scheme.title.en, scheme.description.mr, scheme.description.en),
  );

  const clear = () => {
    setQuery("");
    setLevel("all");
    setCategory("all");
  };

  return (
    <div>
      <div className="space-y-5 rounded-[var(--radius-card)] border border-line bg-card p-4 shadow-[var(--shadow-card)] sm:p-5">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start">
          <SearchBox
            label={t.searchLabel}
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={setQuery}
            clearLabel={dict.common.clearFilters}
          />
          <ChipGroup<LevelFilter>
            label={t.levelLabel}
            value={level}
            onChange={setLevel}
            options={[
              { value: "all", label: dict.common.all },
              { value: "state", label: t.levels.state },
              { value: "central", label: t.levels.central },
            ]}
          />
        </div>
        <ChipGroup<CategoryFilter>
          label={t.categoryLabel}
          value={category}
          onChange={setCategory}
          options={[
            { value: "all", label: dict.common.all },
            ...categoryOrder.map((value) => ({ value, label: t.categories[value] })),
          ]}
        />
      </div>

      <p className="mt-6 mb-4 font-medium text-ink-muted" aria-live="polite">
        {interpolate(t.resultsCount, { count: results.length })}
      </p>

      {results.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((scheme) => (
            <li key={scheme.id}>
              <SchemeCard scheme={scheme} lang={lang} dict={dict} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          action={
            <Button variant="outline" onClick={clear}>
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
