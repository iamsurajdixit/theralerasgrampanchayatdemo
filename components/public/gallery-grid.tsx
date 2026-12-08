"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { interpolate } from "@/lib/i18n/dictionaries";
import { useI18n } from "@/lib/i18n/i18n-provider";
import type { GalleryCategory } from "@/types";
import { ChipGroup } from "./filters";

/** Gallery data already localized on the server. */
export interface GalleryEntry {
  id: string;
  category: GalleryCategory;
  src: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  date: string;
}

type CategoryFilter = GalleryCategory | "all";

export function GalleryGrid({ items }: { items: GalleryEntry[] }) {
  const { dict } = useI18n();
  const t = dict.gallery;
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = Object.keys(t.categories) as GalleryCategory[];
  const visible = items.filter((item) => category === "all" || item.category === category);
  const current = openIndex !== null ? visible[openIndex] : null;

  const step = (delta: number) => {
    if (openIndex === null) return;
    setOpenIndex((openIndex + delta + visible.length) % visible.length);
  };

  const onViewerKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <div>
      <ChipGroup<CategoryFilter>
        label={t.categoryLabel}
        value={category}
        onChange={(value) => {
          setCategory(value);
          setOpenIndex(null);
        }}
        options={[{ value: "all", label: dict.common.all }, ...categories.map((value) => ({ value, label: t.categories[value] }))]}
      />

      {visible.length > 0 ? (
        <ul data-reveal-stagger className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, index) => (
            <li key={item.id}>
              <figure className="lift group/card h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-card shadow-[var(--shadow-card)] hover:border-brand-300">
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="group relative block w-full overflow-hidden"
                  aria-label={interpolate(t.openImage, { title: item.title })}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-card/90 text-brand-800 shadow-[var(--shadow-card)] backdrop-blur-sm">
                    <Expand aria-hidden="true" className="size-5" />
                  </span>
                </button>
                <figcaption className="p-4">
                  <Badge tone="green">{t.categories[item.category]}</Badge>
                  <p className="mt-2 font-bold leading-snug">{item.title}</p>
                  <p className="text-sm text-ink-soft">{item.date}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6">
          <EmptyState>{dict.common.noResults}</EmptyState>
        </div>
      )}

      <Dialog
        open={current !== null}
        onClose={() => setOpenIndex(null)}
        title={current?.title ?? ""}
        description={current ? interpolate(t.counter, { current: (openIndex ?? 0) + 1, total: visible.length }) : undefined}
        closeLabel={t.closeViewer}
        size="xl"
      >
        {current && (
          <div onKeyDown={onViewerKeyDown}>
            <Image
              key={current.id}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="viewer-image max-h-[60dvh] w-full rounded-lg bg-subtle object-contain"
            />
            <p className="mt-3 text-sm text-ink-soft">
              {t.categories[current.category]} · {current.date} · {t.demoNote}
            </p>
            <div className="mt-4 flex justify-between gap-3">
              <Button variant="outline" onClick={() => step(-1)}>
                <ChevronLeft aria-hidden="true" className="size-5" />
                {t.previous}
              </Button>
              <Button variant="outline" onClick={() => step(1)}>
                {t.next}
                <ChevronRight aria-hidden="true" className="size-5" />
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
