"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { siteData } from "@/data/data";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { cn } from "@/lib/utils";

export function BucketList() {
  const [checkedItems, setCheckedItems] = useLocalStorage<Record<string, boolean>>(
    "bucket-list-checked",
    {}
  );

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const totalCount = siteData.bucketList.length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <SectionWrapper id="bucket-list">
      <SectionHeading title={siteData.bucketListSectionTitle} />

      {/* Progress bar */}
      <div className="max-w-md mx-auto mb-8">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>{completedCount} de {totalCount} completos</span>
          <span>{progressPercentage}%</span>
        </div>
        <div className="w-full h-2.5 bg-blush-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-burgundy rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      <div className="max-w-lg mx-auto space-y-3">
        {siteData.bucketList.map((item, index) => {
          const isChecked = checkedItems[item.id] || false;

          return (
            <motion.div
              key={item.id}
              className={cn(
                "flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none",
                isChecked
                  ? "bg-blush-50 border-blush-200"
                  : "bg-white border-blush-100 hover:border-blush-200"
              )}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => toggleItem(item.id)}
              whileTap={{ scale: 0.98 }}
            >
              <div
                className={cn(
                  "w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors",
                  isChecked
                    ? "bg-burgundy border-burgundy"
                    : "border-blush-300"
                )}
              >
                {isChecked && <Check className="w-3 h-3 text-white" />}
              </div>
              <span
                className={cn(
                  "text-sm transition-all",
                  isChecked
                    ? "line-through text-muted-foreground"
                    : "text-foreground"
                )}
              >
                {item.text}
              </span>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
