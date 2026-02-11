"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/data";
import { ScrollArrow } from "@/components/shared/ScrollArrow";
import { FallingHearts } from "@/components/shared/FallingHearts";

export function HeroSection() {
  const words = siteData.heroTitle.split(" ");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${siteData.heroBackgroundImage})` }}
      />
      <div className="absolute inset-0 bg-burgundy/60" />

      <FallingHearts />

      <div className="relative z-10 text-center px-4">
        <motion.div
          className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold"
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: "easeOut" },
                },
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          className="text-white/80 text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto font-sans"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {siteData.heroSubtitle}
        </motion.p>
      </div>

      <ScrollArrow />
    </section>
  );
}
