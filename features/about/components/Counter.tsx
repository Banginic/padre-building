"use client";

import { CountUp } from "@/components/index";
import { motion } from "framer-motion";
import { Briefcase, CalendarClock, Smile, Trophy } from "lucide-react";

const stats = [
  { total: 7, label: "Years of experience", icon: CalendarClock },
  { total: 56, label: "Projects delivered", icon: Briefcase },
  { total: 71, label: "Happy clients", icon: Smile },
  { total: 5, label: "Awards won", icon: Trophy },
];

function Counter() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ amount: 0.2, once: true }}
      aria-label="Key figures"
      className="relative z-10 mx-auto mt-40 w-[94%] max-w-6xl lg:mt-52"
    >
      <dl
        className={[
          "grid grid-cols-2 overflow-hidden rounded-3xl border border-border",
          "bg-background/60 shadow-sm backdrop-blur-2xl lg:grid-cols-4",
        ].join(" ")}
      >
        {stats.map(({ total, label, icon: Icon }) => (
          <div
            key={label}
            className={[
              "flex flex-col items-center gap-4 px-4 py-8 text-center md:py-10 lg:items-start lg:px-8 lg:py-12 lg:text-left",
              // 2-col dividers on mobile
              "border-border [&:nth-child(even)]:border-l [&:nth-child(n+3)]:border-t",
              // 4-col dividers on desktop
              "lg:[&:nth-child(n+3)]:border-t-0 lg:[&:not(:first-child)]:border-l",
            ].join(" ")}
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-mano/10 text-mano">
              <Icon className="size-5" aria-hidden />
            </span>

            <div className="flex flex-col gap-1">
              <dd className="order-1 text-4xl font-semibold tabular-nums tracking-tight text-mano lg:text-6xl">
                <CountUp end={total} suffix="+" />
              </dd>
              <dt className="order-2 text-sm text-muted-foreground lg:text-base">
                {label}
              </dt>
            </div>
          </div>
        ))}
      </dl>
    </motion.section>
  );
}

export default Counter;