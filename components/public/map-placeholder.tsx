import { MapPin } from "lucide-react";

/** Neutral placeholder until a real, verified map location is available. */
export function MapPlaceholder({ label, note }: { label: string; note?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative grid min-h-64 place-items-center overflow-hidden rounded-[var(--radius-card)] border border-line bg-brand-50"
      style={{
        backgroundImage:
          "linear-gradient(var(--color-brand-100) 1px, transparent 1px), linear-gradient(90deg, var(--color-brand-100) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <div className="relative px-6 text-center">
        <MapPin aria-hidden="true" className="mx-auto size-10 text-brand-700" />
        <p className="mt-2 font-semibold text-brand-900">{label}</p>
        {note && <p className="mt-1 text-sm text-ink-muted">{note}</p>}
      </div>
    </div>
  );
}
