"use client";

import SectionHeading from "@/components/share/SectionHeading";
import { motion } from "framer-motion";
import Image from "next/image";
import plansImage from "@/public/images/architecture-plans.jpg";

function ArchitectureSection() {
  const planTypes = [
    { img: "/images/3D.jpeg", title: "Plan de masse" },
    { img: "/images/architecture-plans.jpg", title: "Plan de fondation" },
    { img: "/images/coup.jpeg", title: "Coupe" },
    { img: "/images/architecture-plans.jpg", title: "Plan de distribution" },
    { img: "/images/elevation.jpeg", title: "Élévation" },
    { img: "/images/3D.jpeg", title: "Vue 3D" },
  ];

  const fade = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65 },
  };
  return (
    <section className="section-pad bg-background">
      <div className="mx-auto max-w-345 px-5 lg:px-8">
        <SectionHeading
          eyebrow="Études architecturales"
          title="Du trait à la matière"
          subtitle="Explorez les documents qui donnent forme, structure et précision à chaque projet."
        />
        <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {planTypes.map((plan, i) => (
            <motion.div
              key={plan.title}
              {...fade}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              className="group relative aspect-4/3 overflow-hidden bg-card"
            >
              <Image
                src={plan.img}
                alt={plan.title}
                width={800}
                height={600}
                loading="lazy"
                className={`h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 ${i % 3 === 1 ? "object-left" : i % 3 === 2 ? "object-right" : "object-center"}`}
              />
              <div className="technical-grid absolute inset-0 opacity-0 transition-opacity group-hover:opacity-30" />
              <div className="absolute inset-x-0 bottom-0 bg-card/90 p-4 backdrop-blur">
                <span className="text-xs font-bold uppercase tracking-[.16em]">
                  {plan.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ArchitectureSection;
