"use client";

import { motion } from "framer-motion";
import {
  Film,
  Hand,
  UtensilsCrossed,
  Map,
  Coffee,
  Heart,
} from "lucide-react";
import { siteData } from "@/data/data";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FlipCard } from "@/components/shared/FlipCard";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Film,
  Hand,
  UtensilsCrossed,
  Map,
  Coffee,
  Heart,
};

export function LoveCoupons() {
  return (
    <SectionWrapper id="coupons">
      <SectionHeading
        title={siteData.couponsSectionTitle}
        subtitle="Clique em um cupom para revelá-lo!"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {siteData.coupons.map((coupon, index) => {
          const Icon = iconMap[coupon.icon] || Heart;

          return (
            <motion.div
              key={coupon.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <FlipCard
                className="h-48 md:h-56"
                front={
                  <div className="w-full h-full bg-gradient-to-br from-burgundy to-blush-800 rounded-xl flex flex-col items-center justify-center gap-3 text-white p-4 shadow-md">
                    <Icon className="w-8 h-8" />
                    <h3 className="font-serif text-lg font-bold text-center">
                      {coupon.title}
                    </h3>
                    <p className="text-xs text-white/70">Toque para revelar</p>
                  </div>
                }
                back={
                  <div className="w-full h-full bg-white rounded-xl flex flex-col items-center justify-center gap-3 p-4 shadow-md border border-blush-100">
                    <p className="text-sm text-foreground text-center leading-relaxed">
                      {coupon.backMessage}
                    </p>
                    {coupon.redeemCode && (
                      <span className="inline-block text-xs font-mono bg-blush-50 text-burgundy px-3 py-1 rounded-full border border-blush-200">
                        {coupon.redeemCode}
                      </span>
                    )}
                  </div>
                }
              />
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
