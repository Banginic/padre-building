"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Archivo } from "next/font/google";
import { Button } from "@/components/ui/button";
import HeroSlider from "./HeroSlider";

const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "800"] });

// Edit the copy here (swap to French if needed)
const content = {
lines: ["Conçus pour durer.", "Livrés dans les délais."],
text: "Des maisons individuelles aux complexes commerciaux, nos ingénieurs et nos équipes de chantier vous accompagnent de la conception des plans jusqu'à la livraison de votre projet.",
};

const NAVY = "#1B2A3A";

export default function Hero() {
  const reduce = useReducedMotion();
  const slides = [
    { src: "/hero/hero1.png", alt: "/hero1.png", caption: "PHOTO 1" },
    { src: "/hero/hero2.png", alt: "/hero2.png", caption: "PHOTO 2" },
    { src: "/hero/hero3.png", alt: "/hero3.png", caption: "PHOTO 3" },
    { src: "/hero/hero4.png", alt: "/hero4.png", caption: "PHOTO 4" },
  ];

  return (
    <section
      className={`${archivo.className} relative overflow-hidden`}
      style={{
        backgroundColor: "#E4E6E8",
        backgroundImage: `linear-gradient(rgba(27,42,58,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(27,42,58,0.07) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
        color: NAVY,
      }}
    >
      <div className="mx-auto grid min-h-[90vh] max-w-6xl 2xl:max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12">
        {/* text */}
        <div className="pt-16 lg:pt-0">
          <h1 className="text-5xl font-medium font-display leading-[1.02] text-center lg:text-left tracking-tight sm:text-5xl 2xl:text-6xl">
            {content.lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: reduce ? 0 : "105%" }}
                  animate={{ y: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : {
                          delay: 0.15 + i * 0.15,
                          duration: 0.7,
                          ease: [0.22, 1, 0.36, 1],
                        }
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
            <Button asChild size={"lg"} className="h-12">
              <Link href={"/services"}>Services</Link>
            </Button>
            <Button variant={"secondary"} asChild size={"lg"} className="h-12">
              <Link href={"/projects"}>Nos Projets</Link>
            </Button>
          </motion.div>
        </div>

        {/* animated building */}
        <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
          <HeroSlider slides={slides} />
        </div>
      </div>
    </section>
  );
}
