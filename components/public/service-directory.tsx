"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/primitives";
import { interpolate } from "@/lib/i18n/dictionaries";
import { useI18n } from "@/lib/i18n/i18n-provider";
import type { ServiceAuthority, ServiceCategory, ServiceInfo } from "@/types";
import { ChipGroup, matchesQuery, SearchBox } from "./filters";
import { ServiceCard } from "./service-card";

type CategoryFilter = ServiceCategory | "all";
type AuthorityFilter = ServiceAuthority | "all";

/** Searchable, filterable list of services. Frequently used services are listed first. */
export function ServiceDirectory({ services }: { services: ServiceInfo[] }) {
  const { lang, dict } = useI18n();
  const t = dict.services;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [authority, setAuthority] = useState<AuthorityFilter>("all");

  const categories = Array.from(new Set(services.map((service) => service.category)));
  const results = services
    .filter(
      (service) =>
        (category === "all" || service.category === category) &&
        (authority === "all" || service.authority === authority) &&
        // Search both languages so either word finds the service.
        matchesQuery(query, service.title.mr, service.title.en, service.summary.mr, service.summary.en),
    )
    // Stable sort: featured (frequently used) services first, original order otherwise.
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  const clear = () => {
    setQuery("");
    setCategory("all");
    setAuthority("all");
  };

  return (
    <div>
      <div className="grid gap-5 rounded-[var(--radius-card)] border border-line bg-card p-4 shadow-[var(--shadow-card)] sm:p-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start">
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
          options={[
            { value: "all", label: dict.common.all },
            ...categories.map((value) => ({ value, label: t.categories[value] })),
          ]}
        />
        <div className="lg:col-start-2">
          <ChipGroup<AuthorityFilter>
            label={t.legendTitle}
            value={authority}
            onChange={setAuthority}
            options={[
              { value: "all", label: dict.common.all },
              { value: "gram-panchayat", label: t.authority["gram-panchayat"] },
              { value: "other-department", label: t.authority["other-department"] },
            ]}
          />
        </div>
      </div>

      <p className="mt-6 mb-4 font-medium text-ink-muted" aria-live="polite">
        {interpolate(t.resultsCount, { count: results.length })}
      </p>

      {results.length > 0 ? (
        <ul data-reveal-stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((service) => (
            <li key={service.slug}>
              <ServiceCard service={service} lang={lang} dict={dict} />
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
