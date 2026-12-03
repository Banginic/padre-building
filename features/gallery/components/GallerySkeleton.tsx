interface PhotoRowSkeletonProps {
  /** Number of placeholder cards to show (default 6) */
  count?: number;
}

/* Mirrors the layout of PhotoRow: same header, same alternating
   16:9 card sizes and the same vertical stagger, so nothing jumps
   when the real gallery replaces it. The marquee is not animated. */
export  const PhotoRowSkeleton = ({ count = 6 }: PhotoRowSkeletonProps) => {
  return (
    <div
      className="mb-14 last:mb-0"
      role="status"
      aria-busy="true"
      aria-label="Chargement de la galerie"
    >
      {/* Header: icon, label, rule, count */}
      <div className="mx-auto mb-6 flex max-w-7xl items-center gap-4 px-5 lg:px-8">
        <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-muted" />
        <div className="h-6 w-40 animate-pulse rounded-md bg-muted md:w-56" />
        <span className="h-px flex-1 bg-border" aria-hidden />
        <div className="h-4 w-16 animate-pulse rounded-md bg-muted" />
      </div>

      {/* Cards, faded at both edges like the real row */}
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-fit gap-5 py-6 pl-5 lg:pl-8">
          {Array.from({ length: count }).map((_, index) => {
            const isLarge = index % 2 === 0;

            return (
              <div
                key={index}
                className={`relative aspect-video shrink-0 animate-pulse overflow-hidden rounded-2xl bg-muted ring-1 ring-border ${
                  isLarge
                    ? "w-72 md:w-80 lg:w-[26rem]"
                    : "w-60 translate-y-6 md:w-72 lg:w-80"
                }`}
                style={{ animationDelay: `${index * 120}ms` }}
              />
            );
          })}
        </div>
      </div>

      <span className="sr-only">Chargement des photos…</span>
    </div>
  );
};

/* Optional: render two rows, matching a gallery section with two PhotoRows.
   Use this as the fallback of a <Suspense> or in loading.tsx. */
export  const GallerySkeleton = ({ rows = 2 }: { rows?: number }) => (
  <>
    {Array.from({ length: rows }).map((_, i) => (
      <PhotoRowSkeleton key={i} />
    ))}
  </>
);