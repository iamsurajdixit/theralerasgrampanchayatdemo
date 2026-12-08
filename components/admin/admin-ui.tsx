import type { ReactNode } from "react";
import { CircleCheck, CircleX, Hourglass, Info, ScanSearch, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/format";
import type { ApplicationStatus } from "@/types";

export function AdminPageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-[1.75rem] sm:text-[2rem]">{title}</h1>
        {description && <p className="mt-1 text-ink-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export const statusLabels: Record<ApplicationStatus, string> = {
  pending: "Pending",
  "under-review": "Under review",
  approved: "Approved",
  rejected: "Rejected",
};

/** Chart order: approved, pending, under review, rejected (red and green never adjacent). */
export const statusChartOrder: ApplicationStatus[] = ["approved", "pending", "under-review", "rejected"];

export const statusMeta: Record<ApplicationStatus, { icon: LucideIcon; tone: "amber" | "blue" | "green" | "red"; chart: string }> = {
  pending: { icon: Hourglass, tone: "amber", chart: "bg-chart-pending" },
  "under-review": { icon: ScanSearch, tone: "blue", chart: "bg-chart-review" },
  approved: { icon: CircleCheck, tone: "green", chart: "bg-chart-approved" },
  rejected: { icon: CircleX, tone: "red", chart: "bg-chart-rejected" },
};

/** Status is always shown as icon + label, never colour alone. */
export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const { icon: Icon, tone } = statusMeta[status];
  return (
    <Badge tone={tone}>
      <Icon aria-hidden="true" />
      {statusLabels[status]}
    </Badge>
  );
}

export function StatCard({
  label,
  value,
  icon,
  tone = "green",
  hint,
}: {
  label: string;
  value: number | string;
  icon: ReactNode;
  tone?: "green" | "amber" | "blue" | "red";
  hint?: string;
}) {
  const tones = {
    green: "bg-brand-50 text-brand-700 ring-brand-100",
    amber: "bg-notice-50 text-notice-700 ring-notice-200",
    blue: "bg-info-50 text-info-700 ring-info-200",
    red: "bg-danger-50 text-danger-600 ring-danger-200",
  };
  return (
    <div className="flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-card p-4 shadow-[var(--shadow-card)] sm:p-5">
      <span aria-hidden="true" className={cn("grid size-12 shrink-0 place-items-center rounded-xl ring-1 [&_svg]:size-6", tones[tone])}>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[0.95rem] text-ink-muted">{label}</p>
        <p className="text-[1.75rem] leading-tight font-extrabold tabular-nums">{value}</p>
        {hint && <p className="text-sm text-ink-soft">{hint}</p>}
      </div>
    </div>
  );
}

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <p className="mb-6 flex gap-2.5 rounded-[var(--radius-control)] border border-info-200 bg-info-50 px-4 py-3 text-[0.95rem] text-ink-muted">
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-info-700" />
      <span>{children}</span>
    </p>
  );
}

/** Formats an ISO date for the English admin UI. */
export function adminDate(iso: string) {
  return formatDate(iso, "en", "short");
}
