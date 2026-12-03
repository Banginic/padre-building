import { placeholdeImage } from "@/assets/photos";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
function HeroImages() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxSlow = useTransform(scrollY, [0, 600], [0, 80]);
  const parallaxFast = useTransform(scrollY, [0, 600], [0, -60]);

  return (
    <div className="relative mx-auto h-[420px] w-full max-w-lg sm:h-[520px]">
      <motion.div
        style={{ y: parallaxSlow }}
        initial={{ opacity: 0, x: 40, rotate: 4 }}
        animate={{ opacity: 1, x: 0, rotate: 2 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ rotate: 0, scale: 1.02 }}
        className="absolute right-0 top-0 w-[68%] overflow-hidden rounded-[2rem] shadow-lift"
      >
        <motion.div
          animate={reduced ? {} : { y: [0, -12, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        >
          <Image
            src={'/images/outside.jpeg'}
            alt="Geena stocks and inventory"
            width={900}
            height={1100}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: parallaxFast }}
        initial={{ opacity: 0, y: 60, rotate: -8 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ rotate: 0, scale: 1.03 }}
        className="absolute bottom-10 left-0 w-[56%] overflow-hidden rounded-[1.75rem] shadow-lift"
      >
        <Image
          src={'/images/group-photo1.jpeg'}
          alt="Geena group photo"
          width={900}
          height={700}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.75 }}
        whileHover={{ scale: 1.06, rotate: 3 }}
        className="absolute bottom-0 right-6 w-[38%] overflow-hidden rounded-[1.5rem] border-4 border-card shadow-lift"
      >
        <motion.div
          animate={reduced ? {} : { y: [0, 10, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        >
          <Image
            src={'/images/doctor1.jpeg'}
            alt="Doctor prescribing"
            width={800}
            height={800}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default HeroImages;
