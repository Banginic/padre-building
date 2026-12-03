import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dispatch, SetStateAction } from "react";
import { TestimonialType } from "../types";
import Image from "next/image";

interface PropsType {
  index: number;
  setIndex: Dispatch<SetStateAction<number>>;
  testimonials: TestimonialType[]
}

function TestimonailGrid({ index, setIndex, testimonials }: PropsType) {
  return (
    <div className="relative mt-16 rounded-[2rem] border border-ring/20 bg-card p-8 shadow-md md:p-14">
      <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 font-serif text-8xl leading-none text-primary/30">
        "
      </span>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-serif text-2xl italic leading-relaxed text-[color:var(--charcoal)] md:text-3xl">
            {testimonials[index].body}
          </p>
        <div className="mt-6 flex items-center justify-center gap-4">
            <div className="size-14 rounded-full relative">
            <Image
              src={testimonials[index].photo}
              alt={testimonials[index].name}
              fill
              className="rounded-full object-cover"
            />
          </div>
        </div>
          <div className="mt-4  text-lg font-semibold text-[color:var(--gold-deep)]">
            {testimonials[index].name}
          </div>
          <div className="text-xs  tracking-widest text-muted-foreground">
            {testimonials[index].projectName}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-center gap-4">
        {/* <button
          aria-label="Previous"
          onClick={() =>
            setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
          }
          className="grid h-10 w-10 place-items-center rounded-full border border-ring transition-colors hover:border-ring/30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button> */}
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimony ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-8 bg-foreground" : "w-2 bg-muted-foreground",
              )}
            />
          ))}
        </div>
        {/* <button
          aria-label="Next"
          onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
          className="grid h-10 w-10 place-items-center rounded-full border border-ring transition-colors hover:border-ring/30"
        >
          <ChevronRight className="h-4 w-4" />
        </button> */}
      </div>
    </div>
  );
}

export default TestimonailGrid;
