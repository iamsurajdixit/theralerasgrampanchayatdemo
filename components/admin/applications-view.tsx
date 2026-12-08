"use client";

import { useId, useState } from "react";
import { CircleCheck, CircleX, Eye, Hourglass } from "lucide-react";
import { SearchBox, matchesQuery } from "@/components/public/filters";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Select, TextArea } from "@/components/ui/form-fields";
import { Card, EmptyState } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import type { ApplicationRecord, ApplicationStatus } from "@/types";
import { useAdmin } from "./admin-data-provider";
import { AdminPageHeader, adminDate, DemoNote, StatusBadge, statusLabels } from "./admin-ui";

const statuses: ApplicationStatus[] = ["pending", "under-review", "approved", "rejected"];

export function ApplicationsView() {
  const { applications, services, serviceName, update, logActivity } = useAdmin();
  const toast = useToast();
  const statusId = useId();
  const serviceId = useId();
  const remarksId = useId();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ApplicationStatus | "all">("all");
  const [service, setService] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [remarks, setRemarks] = useState("");

  const results = applications
    .filter(
      (item) =>
        (status === "all" || item.status === status) &&
        (service === "all" || item.serviceSlug === service) &&
        matchesQuery(query, item.id, item.applicantName),
    )
    .sort((a, b) => b.submittedOn.localeCompare(a.submittedOn));

  const selected = applications.find((item) => item.id === selectedId) ?? null;
  const servicesWithForms = services.filter((item) => item.hasApplicationForm);

  const open = (item: ApplicationRecord) => {
    setSelectedId(item.id);
    setRemarks(item.remarks ?? "");
  };

  const setApplicationStatus = (next: ApplicationStatus) => {
    if (!selected) return;
    update("applications", (list) =>
      list.map((item) => (item.id === selected.id ? { ...item, status: next, remarks: remarks.trim() || undefined } : item)),
    );
    const tone = next === "approved" ? "success" : next === "rejected" ? "danger" : "warning";
    logActivity(`Application ${selected.id} marked as ${statusLabels[next].toLowerCase()}`, tone);
    toast({ title: `Marked as ${statusLabels[next].toLowerCase()}`, description: `${selected.id} (demo — nothing was sent)` });
    setSelectedId(null);
  };

  return (
    <>
      <AdminPageHeader title="Applications" description="Search, filter and review service applications." />
      <DemoNote>Applicant names are fictional. Status changes only update this browser tab.</DemoNote>

      <Card className="grid gap-4 p-4 sm:p-5 md:grid-cols-3">
        <SearchBox label="Search by ID or name" value={query} onChange={setQuery} clearLabel="Clear search" placeholder="e.g. DEMO-BC" />
        <div className="flex flex-col gap-1.5">
          <label htmlFor={statusId} className="font-semibold">
            Status
          </label>
          <Select id={statusId} value={status} onChange={(event) => setStatus(event.target.value as ApplicationStatus | "all")}>
            <option value="all">All statuses</option>
            {statuses.map((value) => (
              <option key={value} value={value}>
                {statusLabels[value]}
              </option>
            ))}
          </Select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={serviceId} className="font-semibold">
            Service
          </label>
          <Select id={serviceId} value={service} onChange={(event) => setService(event.target.value)}>
            <option value="all">All services</option>
            {servicesWithForms.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title.en}
              </option>
            ))}
          </Select>
        </div>
      </Card>

      <p className="mt-5 mb-3 font-medium text-ink-muted" aria-live="polite">
        {results.length} of {applications.length} applications
      </p>

      {results.length === 0 ? (
        <EmptyState>No applications match these filters.</EmptyState>
      ) : (
        <>
          {/* Table for tablets and larger */}
          <Card className="hidden overflow-x-auto md:block">
            <table className="w-full text-left">
              <thead className="border-b border-line bg-surface text-sm text-ink-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Application ID</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Applicant</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Service</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Submitted</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3 font-semibold"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {results.map((item) => (
                  <tr key={item.id} className="hover:bg-surface">
                    <td className="px-4 py-3 font-mono text-sm">{item.id}</td>
                    <td className="px-4 py-3 font-semibold">{item.applicantName}</td>
                    <td className="px-4 py-3">{serviceName(item.serviceSlug)}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{adminDate(item.submittedOn)}</td>
                    <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant="outline" onClick={() => open(item)}>
                        <Eye aria-hidden="true" className="size-4" />
                        View<span className="sr-only"> {item.id}</span>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Cards for phones */}
          <ul className="space-y-3 md:hidden">
            {results.map((item) => (
              <li key={item.id}>
                <Card className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold">{item.applicantName}</p>
                      <p className="font-mono text-sm text-ink-soft">{item.id}</p>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-2 text-ink-muted">
                    {serviceName(item.serviceSlug)} · {adminDate(item.submittedOn)}
                  </p>
                  <Button size="sm" variant="outline" className="mt-3 w-full" onClick={() => open(item)}>
                    <Eye aria-hidden="true" className="size-4" />
                    View details<span className="sr-only"> {item.id}</span>
                  </Button>
                </Card>
              </li>
            ))}
          </ul>
        </>
      )}

      <Dialog
        open={selected !== null}
        onClose={() => setSelectedId(null)}
        title={selected ? `Application ${selected.id}` : ""}
        description="Demo record — fictional data"
        size="lg"
        footer={
          selected && (
            <>
              <Button variant="outline" onClick={() => setApplicationStatus("under-review")}>
                <Hourglass aria-hidden="true" className="size-4" />
                Mark under review
              </Button>
              <Button variant="danger" onClick={() => setApplicationStatus("rejected")}>
                <CircleX aria-hidden="true" className="size-4" />
                Reject
              </Button>
              <Button onClick={() => setApplicationStatus("approved")}>
                <CircleCheck aria-hidden="true" className="size-4" />
                Approve
              </Button>
            </>
          )
        }
      >
        {selected && (
          <div className="space-y-5">
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              <Detail label="Applicant" value={selected.applicantName} />
              <Detail label="Mobile (masked)" value={selected.mobile} />
              <Detail label="Service" value={serviceName(selected.serviceSlug)} />
              <Detail label="Village" value={selected.village} />
              <Detail label="Submitted on" value={adminDate(selected.submittedOn)} />
              <div>
                <dt className="text-sm text-ink-soft">Current status</dt>
                <dd className="mt-0.5"><StatusBadge status={selected.status} /></dd>
              </div>
            </dl>
            <div className="rounded-lg border border-dashed border-line-strong bg-surface p-3 text-sm text-ink-muted">
              Uploaded documents would be listed here from secure storage once the backend is connected.
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={remarksId} className="font-semibold">
                Remarks <span className="font-normal text-ink-soft">(optional)</span>
              </label>
              <TextArea id={remarksId} rows={3} value={remarks} onChange={(event) => setRemarks(event.target.value)} />
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-ink-soft">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
