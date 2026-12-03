"use client";

import SectionHeading from "@/components/share/SectionHeading";
import { motion } from "framer-motion";
import heroImage from "@/public/images/hero1.jpg";
import Image from "next/image";

function AboutSection() {
  const fade = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65 },
  };

  return (
    <section id="about" className="section-pad bg-background">
      <div className="mx-auto grid max-w-[1380px] gap-14 px-5 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
        <motion.div {...fade} className="relative">
          <Image
            src={heroImage}
            alt="Équipe Archicarte sur un chantier"
            width={1920}
            height={1280}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover md:aspect-[5/4] lg:aspect-[4/5] rounded-2xl"
          />
        </motion.div>
        <div className="flex flex-col justify-center">
          <SectionHeading
            eyebrow="À propos de nous"
            title="À propos d'Archicarte"
            subtitle="Une expertise technique au cœur de vos projets"
          />
          <motion.p
            {...fade}
            className="mt-6 text-sm leading-7 text-muted-foreground"
          >
            Archicarte SARL intervient dans les domaines de la topographie, de
            l'ingénierie, de la géomatique et de l'expertise immobilière.
            L'entreprise accompagne ses clients dans la compréhension, la
            préparation et la réalisation de leurs projets grâce à des solutions
            techniques adaptées.
          </motion.p>
          <motion.p
            {...fade}
            className="mt-2 text-sm leading-7 text-muted-foreground"
          >
            De l'acquisition des données sur le terrain à leur exploitation,
            notre approche vise à fournir des informations utiles, des études
            structurées et des outils adaptés aux exigences de chaque projet.
          </motion.p>
          <motion.div
            {...fade}
            className="mt-10 grid grid-cols-2 border-l border-t border-border"
          >
            {[
              ["75+", "Projets réalisés"],
              ["8+", "Années d’expérience"],
              ["132+", "Clients accompagnés"],
              ["100%", "Engagement"],
            ].map(([value, label]) => (
              <div key={label} className="border-b border-r border-border p-5">
                <div className="font-display text-3xl font-semibold text-primary">
                  {value}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
