"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type Slide = { src: string; alt: string; caption?: string };

const INTERVAL = 5000; // ms between slides

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback(
    (n: number) => setIndex(((n % count) + count) % count),
    [count],
  );

  // autoplay: the timer restarts every time the slide changes
  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearTimeout(id);
  }, [index, paused, reduce, count]);

  const slide = slides[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Our recent projects"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* offset frame behind the photo */}
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 h-full w-full border-2 border-[#F26B1D]"
      />

      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1B2A3A] lg:aspect-[5/6]">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0 touch-pan-y"
            initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    opacity: { duration: 0.8 },
                    scale: { duration: 6, ease: "linear" },
                  }
            }
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(index + 1);
              else if (info.offset.x > 60) go(index - 1);
            }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              draggable={false}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="select-none object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* caption */}
        {slide.caption && (
          <div className="absolute bottom-0 left-0 max-w-[70%] bg-[#1B2A3A] px-5 py-3 text-sm font-medium text-white">
            {slide.caption}
          </div>
        )}

        {/* prev / next */}
        {count > 1 && (
          <div className="absolute bottom-0 right-0 flex">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous photo"
              className="flex h-12 w-12 items-center justify-center bg-[#F26B1D] text-[#1B2A3A] transition-colors hover:bg-[#d95a12] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1B2A3A]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next photo"
              className="flex h-12 w-12 items-center justify-center bg-[#1B2A3A] text-white transition-colors hover:bg-[#2a4058] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#F26B1D]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {/* slide position */}
      {count > 1 && (
        <div
          className="mt-6 flex gap-2"
          role="tablist"
          aria-label="Choose photo"
        >
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Photo ${i + 1} of ${count}`}
              onClick={() => go(i)}
              className={`h-1.5 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B1D] ${
                i === index
                  ? "w-10 bg-[#F26B1D]"
                  : "w-5 bg-[#1B2A3A]/30 hover:bg-[#1B2A3A]/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
