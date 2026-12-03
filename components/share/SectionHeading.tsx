"use client";

import { motion } from "framer-motion";

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}) {
  const fade = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65 },
  };
  return (
    <motion.div {...fade} className="max-w-3xl mx-auto ">
      <div
        className={` ${center ? "text-center justify-center" : "text-left"}  mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-primary`}
      >
        {/* <span className="h-px w-10 bg-primary text-[10px]" /> */}
        {eyebrow ?? ''}
      </div>
      <h2
        className={`font-display section-title text-black  ${light ? "text-background" : "text-foreground"} ${center ? "text-center" : "text-left"} `}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 max-w-3xl subtitle  ${light ? "text-background/75" : "text-muted-foreground"} ${center ? "text-center" : "text-left"}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
export default SectionHeading;
