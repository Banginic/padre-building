"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GalleryType } from "../types";

interface PhotoRowProps {
  images: GalleryType[];
  direction: "left" | "right";
  label: string;
  icon: React.ReactNode;
}

export const PhotoRow = ({ images, direction, label, icon }: PhotoRowProps) => {
  const [active, setActive] = useState<number | null>(null);

  // Duplicate images for a seamless loop
  const duplicatedImages = [...images, ...images];

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () =>
      setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length],
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length],
  );

  // Keyboard controls and scroll lock while the lightbox is open
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active, close, prev, next]);

  return (
    <div className="mb-14 last:mb-0">
      {/* Row header: icon, label, rule, count */}
      <div className="mx-auto mb-6 flex max-w-7xl items-center gap-4 px-5 lg:px-8">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          {icon}
        </span>
        <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-xl">
          {label}
        </h2>
        <span className="h-px flex-1 bg-border" aria-hidden />
        <span className="text-sm text-muted-foreground">
          {images.length} photos
        </span>
      </div>

      {/* Scrolling container, faded at both edges.
          With reduced motion the marquee stops and the row becomes swipeable. */}
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none] motion-reduce:snap-x">
        <div
          className={`flex w-fit gap-5 py-6 ${
            direction === "left"
              ? "animate-scroll-left"
              : "animate-scroll-right"
          } pause-animation motion-reduce:animate-none`}
        >
          {duplicatedImages.map((item, index) => {
            const realIndex = index % images.length;
            const isCopy = index >= images.length;
            const isLarge = index % 2 === 0;

            return (
              <button
                key={index}
                type="button"
                onClick={() => setActive(realIndex)}
                aria-hidden={isCopy}
                tabIndex={isCopy ? -1 : 0}
                aria-label={`Agrandir : ${label}, photo ${realIndex + 1}`}
                className={`group relative aspect-video shrink-0 cursor-zoom-in snap-center overflow-hidden rounded-2xl text-left shadow-md ring-1 ring-border transition-all duration-500 hover:z-10 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isLarge
                    ? "w-72 md:w-80 lg:w-[26rem]"
                    : "w-60 translate-y-6 md:w-72 lg:w-80"
                }`}
              >
                <Image
                  src={item.photo}
                  alt={`${label} photo ${realIndex + 1}`}
                  fill
                  sizes="(min-width: 1024px) 416px, (min-width: 768px) 320px, 288px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute bottom-3 left-3 flex translate-y-2 items-center gap-2 rounded-full bg-background/95 px-3 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden />
                  Agrandir
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${label}, photo ${active + 1} sur ${images.length}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Fermer"
            autoFocus
            className="absolute z-50 right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Photo précédente"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[active].photo}
              alt={`${label} photo ${active + 1}`}
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Photo suivante"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-white/80">
            {active + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  );
};