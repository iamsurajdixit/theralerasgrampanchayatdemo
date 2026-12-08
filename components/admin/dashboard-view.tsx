"use client";

import Link from "next/link";
import { ArrowRight, CircleCheck, CircleX, ClipboardList, Hourglass, ImagePlus, Landmark, Megaphone, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { cn } from "@/lib/utils/cn";
import type { ApplicationStatus } from "@/types";
import { useAdmin } from "./admin-data-provider";
import { AdminPageHeader, adminDate, DemoNote, StatCard, StatusBadge, statusChartOrder, statusLabels, statusMeta } from "./admin-ui";

const activityDot = { success: "bg-chart-approved", info: "bg-chart-review", warning: "bg-chart-pending", danger: "bg-chart-rejected" };

const quickActions: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/admin/applications", label: "Review pending applications", icon: ClipboardList },
  { href: "/admin/notices", label: "Add or publish a notice", icon: Megaphone },
  { href: "/admin/gallery", label: "Upload gallery photos", icon: ImagePlus },
  { href: "/admin/village-information", label: "Update village statistics", icon: Landmark },
];

export function DashboardView() {
  const { applications, activity, profile, serviceName } = useAdmin();

  const count = (status: ApplicationStatus) => applications.filter((item) => item.status === status).length;
  const total = applications.length;
  const recent = [...applications].sort((a, b) => b.submittedOn.localeCompare(a.submittedOn)).slice(0, 5);

  return (
    <>
      <AdminPageHeader title="Dashboard" description={`Welcome, ${profile.name}. Here is an overview of the demo data.`} />
      <DemoNote>All figures and applications below are fictional demo data stored only in this browser tab.</DemoNote>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total applications" value={total} icon={<ClipboardList />} tone="blue" />
        <StatCard
          label="Awaiting decision"
          value={count("pending") + count("under-review")}
          hint={`${count("under-review")} under review`}
          icon={<Hourglass />}
          tone="amber"
        />
        <StatCard label="Approved" value={count("approved")} icon={<CircleCheck />} tone="green" />
        <StatCard label="Rejected" value={count("rejected")} icon={<CircleX />} tone="red" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card className="p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold">Application status overview</h2>
            <p className="text-sm text-ink-soft">{total} applications</p>
          </div>
          {total === 0 ? (
            <p className="mt-4 text-ink-muted">No applications yet.</p>
          ) : (
            <>
              {/* Part-to-whole bar; the table below is the accessible, exact view. */}
              <div
                className="mt-5 flex h-5 gap-[2px] overflow-hidden rounded-full"
                role="img"
                aria-label={statusChartOrder.map((status) => `${statusLabels[status]} ${count(status)}`).join(", ")}
              >
                {statusChartOrder
                  .filter((status) => count(status) > 0)
                  .map((status) => (
                    <div
                      key={status}
                      title={`${statusLabels[status]}: ${count(status)} (${Math.round((count(status) / total) * 100)}%)`}
                      className={cn("h-full min-w-1 transition-[flex-grow] duration-500 ease-out hover:brightness-110", statusMeta[status].chart)}
                      style={{ flexGrow: count(status) }}
                    />
                  ))}
              </div>
              <table className="mt-5 w-full text-[0.95rem]">
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Status</th>
                    <th scope="col">Applications</th>
                    <th scope="col">Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {statusChartOrder.map((status) => {
                    const { icon: Icon, chart } = statusMeta[status];
                    const value = count(status);
                    return (
                      <tr key={status}>
                        <th scope="row" className="py-2.5 text-left font-medium">
                          <span className="flex items-center gap-2.5">
                            <span aria-hidden="true" className={cn("size-3 shrink-0 rounded-sm", chart)} />
                            <Icon aria-hidden="true" className="size-4 shrink-0 text-ink-soft" />
                            {statusLabels[status]}
                          </span>
                        </th>
                        <td className="py-2.5 text-right font-bold tabular-nums">{value}</td>
                        <td className="w-16 py-2.5 text-right text-ink-soft tabular-nums">{Math.round((value / total) * 100)}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          )}
        </Card>

        <Card className="p-5 sm:p-6">
          <h2 className="text-lg font-bold">Quick actions</h2>
          <ul className="mt-4 space-y-2">
            {quickActions.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex min-h-12 items-center gap-3 rounded-[var(--radius-control)] border border-line px-3 font-semibold transition-colors hover:border-brand-300 hover:bg-brand-50"
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-brand-700" />
                  <span className="flex-1">{label}</span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Latest applications</h2>
            <Link href="/admin/applications" className="font-semibold text-brand-700 hover:underline">
              View all
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-line">
            {recent.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="min-w-0">
                  <p className="font-semibold">{item.applicantName}</p>
                  <p className="text-sm text-ink-soft">
                    {serviceName(item.serviceSlug)} · {item.id} · {adminDate(item.submittedOn)}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5 sm:p-6">
          <h2 className="text-lg font-bold">Recent activity</h2>
          <ol className="mt-3 space-y-3">
            {activity.slice(0, 7).map((item) => (
              <li key={item.id} className="flex gap-3">
                <span aria-hidden="true" className={cn("mt-2 size-2.5 shrink-0 rounded-full", activityDot[item.tone])} />
                <div>
                  <p>{item.text}</p>
                  <p className="text-sm text-ink-soft">{adminDate(item.date)}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  );
}
