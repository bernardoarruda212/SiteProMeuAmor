"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { siteData } from "@/data/data";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { LightboxDialog } from "@/components/shared/LightboxDialog";
import { GalleryPhoto } from "@/types";

const aspectClasses: Record<GalleryPhoto["aspectRatio"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function PhotoGallery() {
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    photo: GalleryPhoto | null;
  }>({ isOpen: false, photo: null });

  return (
    <SectionWrapper id="gallery">
      <SectionHeading title={siteData.gallerySectionTitle} />

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {siteData.gallery.map((photo, index) => (
          <motion.div
            key={index}
            className="break-inside-avoid cursor-pointer group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setLightbox({ isOpen: true, photo })}
          >
            <div
              className={`relative ${aspectClasses[photo.aspectRatio]} rounded-xl overflow-hidden shadow-sm border border-blush-100`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>
            {photo.caption && (
              <p className="text-xs text-muted-foreground mt-2 text-center">
                {photo.caption}
              </p>
            )}
          </motion.div>
        ))}
      </div>

      <LightboxDialog
        isOpen={lightbox.isOpen}
        onClose={() => setLightbox({ isOpen: false, photo: null })}
        imageSrc={lightbox.photo?.src || ""}
        imageAlt={lightbox.photo?.alt || ""}
        caption={lightbox.photo?.caption}
      />
    </SectionWrapper>
  );
}
