"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Service {
  slug: string;
  image: StaticImageData;
  title: string;
  description: string;
}

interface ServiceCardProps {
  service: Service;
  className?: string;
  /** Change this if your route differs, e.g. "/services" or "/nos-services" */
  basePath?: string;
  /** Label for the link, e.g. "En savoir plus" for French UI */
  ctaLabel?: string;
  /** Set true on the first row of cards to improve LCP */
  priority?: boolean;
}

export function ServiceCard({
  service,
  className,
  basePath = "/services",
  ctaLabel = "En savoir plus",
  priority = false,
}: ServiceCardProps) {
  const reduceMotion = useReducedMotion();

  const imageVariants: Variants = {
    rest: { scale: 1, rotate: 0, y: 0 },
    hover: reduceMotion
      ? { scale: 1, rotate: 0, y: 0 }
      : { scale: 1.06, rotate: -2, y: -4 },
  };

  return (
    <motion.div initial="rest" whileHover="hover" whileFocus="hover" animate="rest">
      <Link
        href={`${basePath}/${service.slug}`}
        aria-label={`${service.title} – ${ctaLabel}`}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card",
          "transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className
        )}
      >
        {/* Illustration stage */}
        <div className="relative m-2 overflow-hidden rounded-[1.25rem] bg-primary/10">
          {/* soft spotlight behind the cartoon */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          />
          <motion.div
            variants={imageVariants}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative aspect-[4/3] w-full p-6 rounded-2xl overflow-hidden"
          >
            <Image
              src={service.image}
              alt={service.title}
              fill
              priority={priority}
              placeholder={service.image.blurDataURL ? "blur" : "empty"}
              sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
              className="object-contain p-6 drop-shadow-[0_12px_16px_rgba(0,0,0,0.12)] rounded-2xl overflow-hidden"
            />
          </motion.div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-3 px-6 pb-6 pt-4">
          <h3 className="text-xl font-semibold leading-snug tracking-tight text-foreground">
            {service.title}
          </h3>

          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {service.description}
          </p>

          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="text-sm font-medium text-foreground">{ctaLabel}</span>
            <span
              className={cn(
                "flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground",
                "transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
              )}
            >
              <ArrowUpRight
                className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}


