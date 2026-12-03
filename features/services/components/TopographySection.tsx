"use client";

import SectionHeading from "@/components/share/SectionHeading";
import { motion } from "framer-motion";
import Image from "next/image";
import topoImage from "@/public/images/hero1.jpg";

function TopographySection() {
  const fade = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65 },
  };
  return (
    <section className="relative bg-secondary py-0">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
        <motion.div
          {...fade}
          className="relative min-h-[480px] overflow-hidden lg:min-h-[720px]"
        >
          <Image
            src={topoImage}
            alt="Géomètre effectuant un levé topographique"
            width={1600}
            height={1200}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="technical-grid absolute inset-0 opacity-30" />
          <div className="absolute bottom-6 left-6 border border-brand-light/20 bg-brand-dark/80 px-4 py-3 text-xs uppercase tracking-[.18em] text-brand-light backdrop-blur">
            Précision • Terrain • Expertise
          </div>
        </motion.div>
        <div className="flex items-center px-5 py-20 lg:px-16">
          <div>
            <SectionHeading
              eyebrow="Topographie"
              title="La précision au cœur de vos projets"
              subtitle="All In One Construction assure un accompagnement topographique complet, fiable et adapté à vos enjeux fonciers et constructifs."
            />
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {[
                "Levés topographiques",
                "Implantation",
                "Dossiers techniques",
                "Dossiers d’obtention du TF",
                "Conseils",
                "Expertise",
                "Suivi des dossiers",
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 border-b border-border py-3 text-sm font-semibold"
                >
                  <span className="size-1.5 bg-primary" />
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TopographySection;
