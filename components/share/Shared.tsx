import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className={className}>
      {children}
    </motion.div>
  );
}

export function Item({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div variants={fadeUp} className={className}>{children}</motion.div>;
}

export function SectionHeading({ eyebrow, title, description, center, invert }: {
  eyebrow: string; title: string; description?: string; center?: boolean; invert?: boolean;
}) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <Item><p className={cn("eyebrow flex items-center gap-3", center && "justify-center", invert && "text-accent")}>
        <span className="h-px w-8 bg-current" />{eyebrow}</p></Item>
      <Item><h2 className={cn("mt-4 text-3xl font-bold tracking-tight md:text-4xl", invert ? "text-navy-foreground" : "text-foreground")}>{title}</h2></Item>
      {description && <Item><p className={cn("mt-4 text-base leading-relaxed md:text-lg", invert ? "text-navy-foreground/75" : "text-muted-foreground")}>{description}</p></Item>}
    </Reveal>
  );
}

export function scrollToContact(requestType?: string) {
  if (requestType) window.dispatchEvent(new CustomEvent("archicarte:request", { detail: requestType }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

export function Contours({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={className}>
      {[40, 70, 100, 130, 160, 190].map((r, i) => (
        <path key={r} d={`M ${200 - r} 200 C ${200 - r} ${200 - r * 0.8}, ${200 + r * 0.9} ${200 - r}, ${200 + r} ${200 - i * 6} S ${200 - r * 0.4} ${200 + r * 1.05}, ${200 - r} 200 Z`}
          stroke="currentColor" strokeWidth="1" />
      ))}
    </svg>
  );
}
