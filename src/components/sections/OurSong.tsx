"use client";

import { motion } from "framer-motion";
import { Music } from "lucide-react";
import { siteData } from "@/data/data";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SoundWaveBar } from "@/components/shared/SoundWaveBar";

export function OurSong() {
  return (
    <SectionWrapper id="song" className="text-center">
      <SectionHeading title={siteData.songSectionTitle} />

      <motion.div
        className="relative max-w-md mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Sound wave decorations */}
        <div className="flex items-end justify-center gap-1 mb-6 h-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <SoundWaveBar
              key={i}
              delay={i * 0.1}
              className="opacity-60"
            />
          ))}
        </div>

        {/* Spotify embed */}
        <div className="rounded-xl overflow-hidden shadow-md border border-blush-100">
          <iframe
            src={siteData.spotifyEmbedUrl}
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl"
          />
        </div>

        {/* Sound wave decorations bottom */}
        <div className="flex items-start justify-center gap-1 mt-6 h-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <SoundWaveBar
              key={i}
              delay={i * 0.1 + 0.5}
              className="opacity-60"
            />
          ))}
        </div>

        {/* Floating music notes */}
        <motion.div
          className="absolute -top-4 -left-4 text-blush-300"
          animate={{ y: [-5, 5, -5], rotate: [-5, 5, -5] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Music className="w-6 h-6" />
        </motion.div>
        <motion.div
          className="absolute -bottom-4 -right-4 text-blush-300"
          animate={{ y: [5, -5, 5], rotate: [5, -5, 5] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        >
          <Music className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
