"use client";

import { motion } from "framer-motion";

type Value = {
  title: string;
  body: string;
};

const VALUES: Value[] = [
  {
    title: "Excellence",
    body: "We are committed to providing excellent service with an eye toward continuous improvement.",
  },
  {
    title: "Professionalism",
    body: "We are qualified, skilled and committed.",
  },
  {
    title: "Honesty & Integrity",
    body: "We model ethical behaviour.",
  },
  {
    title: "Respect & Teamwork",
    body: "An abiding respect for others, and a sustaining commitment to work together.",
  },
];

// Alternates the tag color the same way GEENA's own hanging-tag
// wordmark alternates panel tone across its five letters.
const TONES = [
  { tag: "bg-[#1E3A2B]", text: "text-[#F5EFE3]", eyebrow: "text-[#8DA290]" },
  { tag: "bg-[#B87A34]", text: "text-[#241C15]", eyebrow: "text-[#241C15]/60" },
  { tag: "bg-[#1E3A2B]", text: "text-[#F5EFE3]", eyebrow: "text-[#8DA290]" },
  { tag: "bg-[#B87A34]", text: "text-[#241C15]", eyebrow: "text-[#241C15]/60" },
];

export default function ValueTags() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-4 sm:gap-x-8">
      {VALUES.map((value, i) => {
        const tone = TONES[i % TONES.length];
        return (
          <motion.div
            key={value.title}
            className="relative flex flex-col items-center"
            style={{ transformOrigin: "top center" }}
            initial={{ opacity: 0, y: -28, rotate: i % 2 === 0 ? -6 : 6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{
              rotate: [0, -4, 3, -2, 0],
              transition: { duration: 0.6 },
            }}
          >
            {/* thread */}
            <span aria-hidden className="h-8 w-px bg-[#241C15]/30" />
            {/* grommet */}
            <span
              aria-hidden
              className="-mt-[1px] h-2.5 w-2.5 rounded-full border border-[#241C15]/40 bg-[#F5EFE3]"
            />

            {/* tag body */}
            <div
              className={`relative -mt-[1px] w-full rounded-sm ${tone.tag} px-4 pb-5 pt-6 shadow-[0_10px_20px_-8px_rgba(36,28,21,0.45)] sm:px-5`}
              style={{
                clipPath: "polygon(0 8%, 50% 0, 100% 8%, 100% 100%, 0 100%)",
              }}
            >
              <p
                className={`font-mono text-[10px] uppercase tracking-[0.2em] ${tone.eyebrow}`}
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3
                className={`mt-2 font-serif text-lg leading-tight ${tone.text} sm:text-xl`}
              >
                {value.title}
              </h3>
              <p
                className={`mt-2 text-xs leading-relaxed ${tone.text} opacity-90 sm:text-sm`}
              >
                {value.body}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
