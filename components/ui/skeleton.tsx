import { cn } from "@/lib/utils/cn";
import { Container } from "./primitives";

function Bar({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-md bg-line", className)} />;
}

/**
 * Placeholder that approximates a detail page (title band + two columns),
 * shown briefly during client navigation while URL-specific content loads.
 */
export function DetailPageSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="border-b border-line bg-subtle">
        <Container className="space-y-4 py-8 sm:py-10">
          <Bar className="h-4 w-48" />
          <Bar className="h-10 w-3/4 max-w-xl" />
          <Bar className="h-5 w-full max-w-2xl" />
        </Container>
      </div>
      <Container className="grid gap-8 py-10 sm:py-12 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <Bar className="h-80" />
        <div className="space-y-4">
          <Bar className="h-8 w-1/2" />
          <Bar className="h-40" />
          <Bar className="h-40" />
        </div>
      </Container>
    </div>
  );
}
