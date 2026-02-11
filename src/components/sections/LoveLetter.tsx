"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { siteData } from "@/data/data";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function LoveLetter() {
  return (
    <SectionWrapper id="love-letter">
      <SectionHeading title={siteData.loveLetterTitle} />

      <motion.div
        className="max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="relative bg-white rounded-2xl p-8 md:p-12 shadow-md border border-blush-100">
          {/* Decorative hearts */}
          <motion.div
            className="absolute -top-4 -right-4 text-blush-300"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart className="w-8 h-8 fill-blush-200" />
          </motion.div>
          <motion.div
            className="absolute -bottom-3 -left-3 text-blush-300"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          >
            <Heart className="w-6 h-6 fill-blush-200" />
          </motion.div>

          <p className="text-foreground/80 leading-relaxed whitespace-pre-line font-sans text-sm md:text-base">
            {siteData.loveLetterContent}
          </p>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
