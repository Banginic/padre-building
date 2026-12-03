"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Archivo } from "next/font/google";
import HeroSlider, { type Slide } from "./HeroSlider";

const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "800"] });

// Edit the copy here (swap to French if needed)
const content = {
  lines: ["Built to last.", "Delivered on schedule."],
  text: "From family homes to commercial complexes, our engineers and site crews take your project from drawings to handover.",
  primary: { label: "Request a free quote", href: "/contact" },
  secondary: { label: "View our projects", href: "/projects" },
};

// Put your photos in /public/images/hero/ and list them here
const slides: Slide[] = [
  { src: "/images/hero/1.jpg", alt: "Villa under construction", caption: "Residential villa, Douala" },
  { src: "/images/hero/2.jpg", alt: "Commercial building site", caption: "Commercial complex" },
  { src: "/images/hero/3.jpg", alt: "Finished building exterior", caption: "Completed project" },
];

export default function ConstructionHero() {
  const reduce = useReducedMotion();

  return (
    <section
      className={`${archivo.className} relative overflow-hidden`}
      style={{
        backgroundColor: "#E4E6E8",
        backgroundImage: `linear-gradient(rgba(27,42,58,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(27,42,58,0.07) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
        color: "#1B2A3A",
      }}
    >
      <div className="mx-auto grid min-h-[90vh] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1fr_1.05fr] lg:px-12">
        {/* text */}
        <div>
          <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            {content.lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: reduce ? 0 : "105%" }}
                  animate={{ y: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { delay: 0.15 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                  }
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-md text-lg leading-relaxed text-slate-600"
            initial={{ opacity: reduce ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 0.6, duration: reduce ? 0 : 0.6 }}
          >
            {content.text}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: reduce ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 0.8, duration: reduce ? 0 : 0.6 }}
          >
            <Link
              href={content.primary.href}
              className="inline-flex items-center justify-center bg-[#F26B1D] px-8 py-4 text-base font-bold text-[#1B2A3A] transition-colors hover:bg-[#d95a12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A3A]"
            >
              {content.primary.label}
            </Link>
            <Link
              href={content.secondary.href}
              className="inline-flex items-center justify-center border-2 border-[#1B2A3A] px-8 py-4 text-base font-bold text-[#1B2A3A] transition-colors hover:bg-[#1B2A3A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26B1D]"
            >
              {content.secondary.label}
            </Link>
          </motion.div>
        </div>

        {/* photo slider */}
        <motion.div
          className="mx-auto w-full max-w-xl lg:mr-0"
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 0.4, duration: reduce ? 0 : 0.8 }}
        >
          <HeroSlider slides={slides} />
        </motion.div>
      </div>
    </section>
  );
}