"use client";

import { useState } from "react";
import { Award, Eye, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Badge, Card, EmptyState } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";
import { village } from "@/lib/site";
import { useAdmin } from "./admin-data-provider";
import { AdminPageHeader, adminDate, DemoNote } from "./admin-ui";

type Filter = "all" | "ready" | "issued";

export function CertificatesView() {
  const { applications, serviceName, update, logActivity } = useAdmin();
  const toast = useToast();
  const [filter, setFilter] = useState<Filter>("ready");
  const [previewId, setPreviewId] = useState<string | null>(null);

  const approved = applications.filter((item) => item.status === "approved");
  const results = approved.filter(
    (item) => filter === "all" || (filter === "issued" ? item.certificateIssued : !item.certificateIssued),
  );
  const preview = approved.find((item) => item.id === previewId) ?? null;

  const markIssued = (id: string) => {
    update("applications", (list) => list.map((item) => (item.id === id ? { ...item, certificateIssued: true } : item)));
    logActivity(`Certificate for ${id} marked as issued`, "success");
    toast({ title: "Marked as issued", description: `${id} (demo only)` });
    setPreviewId(null);
  };

  const filters: { value: Filter; label: string }[] = [
    { value: "ready", label: `Ready to issue (${approved.filter((item) => !item.certificateIssued).length})` },
    { value: "issued", label: `Issued (${approved.filter((item) => item.certificateIssued).length})` },
    { value: "all", label: `All approved (${approved.length})` },
  ];

  return (
    <>
      <AdminPageHeader title="Certificates" description="Approved applications waiting for a certificate, and certificates already issued." />
      <DemoNote>
        Certificate previews are mock-ups marked &ldquo;DEMO — NOT VALID&rdquo;. Real certificates must come from the official
        system with proper digital signatures.
      </DemoNote>

      <div role="group" aria-label="Filter certificates" className="mb-5 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            className={cn(
              "min-h-11 rounded-full border px-4 font-semibold",
              filter === item.value ? "border-primary bg-primary text-on-primary" : "border-line-strong bg-card text-ink-muted hover:border-brand-400",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState>Nothing here right now.</EmptyState>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {results.map((item) => (
            <li key={item.id}>
              <Card className="flex h-full flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-lg font-bold">{serviceName(item.serviceSlug)}</p>
                    <p className="text-ink-muted">{item.applicantName}</p>
                    <p className="font-mono text-sm text-ink-soft">{item.id}</p>
                  </div>
                  {item.certificateIssued ? <Badge tone="green">Issued</Badge> : <Badge tone="amber">Ready</Badge>}
                </div>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  <Button size="sm" variant="outline" onClick={() => setPreviewId(item.id)}>
                    <Eye aria-hidden="true" className="size-4" />
                    Preview<span className="sr-only"> {item.id}</span>
                  </Button>
                  {!item.certificateIssued && (
                    <Button size="sm" onClick={() => markIssued(item.id)}>
                      <Award aria-hidden="true" className="size-4" />
                      Mark as issued<span className="sr-only"> {item.id}</span>
                    </Button>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={preview !== null}
        onClose={() => setPreviewId(null)}
        title="Certificate preview (demo)"
        size="lg"
        footer={
          preview && (
            <>
              <Button variant="outline" onClick={() => window.print()}>
                <Printer aria-hidden="true" className="size-4" />
                Print preview
              </Button>
              {!preview.certificateIssued && <Button onClick={() => markIssued(preview.id)}>Mark as issued</Button>}
            </>
          )
        }
      >
        {preview && (
          <div className="relative overflow-hidden rounded-lg border-4 border-double border-brand-700 bg-card p-6 text-center sm:p-8">
            <p
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid -rotate-12 place-items-center text-4xl font-bold text-danger-600/15 sm:text-6xl"
            >
              DEMO — NOT VALID
            </p>
            <p lang="mr" className="text-lg font-bold text-ink">{village.name.mr} ग्रामपंचायत</p>
            <p className="text-sm font-semibold tracking-widest text-ink-soft uppercase">{village.name.en} Gram Panchayat (demo)</p>
            <h3 className="mt-2 text-2xl font-bold text-brand-800">{serviceName(preview.serviceSlug)}</h3>
            <p className="mt-6 text-ink-muted">This sample document shows how a certificate for</p>
            <p className="mt-1 text-xl font-bold">{preview.applicantName}</p>
            <p className="mt-1 text-ink-muted">could look once the official template is approved.</p>
            <dl className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-2 text-left text-sm">
              <dt className="text-ink-soft">Reference</dt>
              <dd className="font-mono">{preview.id}</dd>
              <dt className="text-ink-soft">Applied on</dt>
              <dd>{adminDate(preview.submittedOn)}</dd>
            </dl>
            <p className="mt-8 text-sm font-semibold text-danger-600">This is a prototype preview and is not a valid certificate.</p>
          </div>
        )}
      </Dialog>
    </>
  );
}
