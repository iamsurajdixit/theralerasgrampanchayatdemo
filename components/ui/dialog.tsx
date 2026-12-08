"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  closeLabel?: string;
  size?: "md" | "lg" | "xl";
  children: ReactNode;
  footer?: ReactNode;
}

const sizes = { md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" };

/**
 * Modal dialog built on the native <dialog> element, which provides focus
 * trapping, Escape handling and an accessible modal role for free.
 */
export function Dialog({ open, onClose, title, description, closeLabel = "Close", size = "md", children, footer }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  // `close` events caused by our own programmatic close() must not be reported
  // as a user dismissal: the event is dispatched asynchronously and would
  // otherwise reset the parent's state (e.g. after a Strict Mode effect re-run
  // or when Activity temporarily hides the page).
  const ignoreNextClose = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) {
      ignoreNextClose.current = true;
      dialog.close();
    }
    // Close when the page is hidden by Activity during navigation; it reopens
    // when the page is shown again because `open` is still true.
    return () => {
      if (dialog.open) {
        ignoreNextClose.current = true;
        dialog.close();
      }
    };
  }, [open]);

  const handleClose = () => {
    if (ignoreNextClose.current) {
      ignoreNextClose.current = false;
      return;
    }
    onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className={cn(
        "ui-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-hidden rounded-[var(--radius-card)] border border-line bg-card p-0 text-ink shadow-[var(--shadow-raised)] backdrop:backdrop-blur-[2px]",
        sizes[size],
      )}
    >
      {open && (
        <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div className="min-w-0">
              <h2 id={titleId} className="text-lg font-bold">
                {title}
              </h2>
              {description && (
                <p id={descriptionId} className="mt-0.5 text-sm text-ink-muted">
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="-m-1.5 grid size-11 shrink-0 place-items-center rounded-[var(--radius-control)] text-ink-soft transition-colors hover:bg-subtle hover:text-ink"
              aria-label={closeLabel}
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <div className="overflow-y-auto px-5 py-5">{children}</div>
          {footer && <div className="flex flex-wrap justify-end gap-3 border-t border-line bg-subtle px-5 py-4 max-sm:[&>*]:flex-1">{footer}</div>}
        </div>
      )}
    </dialog>
  );
}
