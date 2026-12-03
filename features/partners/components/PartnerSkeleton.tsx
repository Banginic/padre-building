function Loader() {
  return (
    <article className="w-22 shrink-0 text-center lg:w-32">
      <div className="relative flex h-22 w-22 items-center justify-center overflow-hidden rounded-lg bg-muted lg:h-32 lg:w-32">
        <div className="absolute inset-0 animate-pulse bg-foreground/20" />
      </div>
    </article>
  );
}

function PartnerSkeleton() {
  return (
    <div className="flex gap-6 flex-nowrap overflow-hidden">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
        <Loader key={item} />
      ))}
    </div>
  );
}

export default PartnerSkeleton;
