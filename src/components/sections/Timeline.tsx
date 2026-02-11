"use client";

import { motion } from "framer-motion";
import {
  Heart,
  HeartHandshake,
  Gift,
  Plane,
  MessageCircleHeart,
  Cake,
} from "lucide-react";
import { siteData } from "@/data/data";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  HeartHandshake,
  Gift,
  Plane,
  MessageHeart: MessageCircleHeart,
  Cake,
};

export function Timeline() {
  return (
    <SectionWrapper id="timeline">
      <SectionHeading title={siteData.timelineSectionTitle} />

      <div className="relative">
        {/* Center line */}
        <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-blush-200" />

        <div className="space-y-8 md:space-y-12">
          {siteData.timeline.map((event, index) => {
            const isLeft = index % 2 === 0;
            const Icon = iconMap[event.icon] || Heart;

            return (
              <motion.div
                key={index}
                className={`relative flex items-start gap-4 md:gap-8 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Mobile: icon on left line; Desktop: icon on center line */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-burgundy flex items-center justify-center z-10 shadow-md">
                  <Icon className="w-4 h-4 text-white" />
                </div>

                {/* Content card */}
                <div
                  className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
                    isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                  }`}
                >
                  <div className="bg-white rounded-xl p-5 shadow-sm border border-blush-100">
                    <span className="inline-block text-xs font-medium text-burgundy bg-blush-50 px-3 py-1 rounded-full mb-3">
                      {event.date}
                    </span>
                    <h3 className="font-serif text-lg md:text-xl text-foreground font-bold mb-2">
                      {event.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
