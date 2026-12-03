import { Skeleton } from "@/components/ui/skeleton";

/**
 * Mirrors the layout of ProjectDetails so nothing jumps when data arrives.
 * Keep the sizes below in sync with that component.
 */
function Loading() {
  return (
    <div
      className="relative"
      role="status"
      aria-busy="true"
      aria-label="Loading project"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 md:px-6">
        {/* Back button */}
        <Skeleton className="h-9 w-24 rounded-lg" />

        {/* Header */}
        <header className="mt-6 flex flex-col gap-5 md:mt-8">
          <div className="flex items-center gap-4">
            <Skeleton className="size-14 shrink-0 rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-7 w-48 md:h-9 md:w-80" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>
          <div className="max-w-2xl space-y-2">
            <Skeleton className="h-4 w-full md:h-5" />
            <Skeleton className="h-4 w-11/12 md:h-5" />
            <Skeleton className="h-4 w-2/3 md:h-5" />
          </div>
        </header>

        {/* Cover image */}
        <Skeleton className="mt-8 h-64 w-full rounded-2xl md:h-105 lg:h-130" />

        {/* Body + sidebar */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          {/* Sidebar */}
          <aside className="lg:col-start-2 lg:row-start-1">
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex items-center gap-2">
                <Skeleton className="h-9 flex-1 rounded-md" />
                <Skeleton className="size-9 rounded-md" />
              </div>
              <div className="mt-5 divide-y">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Story + approach */}
          <div className="max-w-2xl space-y-12 lg:col-start-1 lg:row-start-1">
            {[0, 1].map((section) => (
              <section key={section}>
                <Skeleton className="h-6 w-36" />
                <div className="mt-4 space-y-2.5">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-11/12" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <span className="sr-only">Loading project…</span>
    </div>
  );
}

export default Loading;