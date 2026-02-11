"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/data";
import { useRelationshipTimer } from "@/hooks/useRelationshipTimer";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface TimerDisplayProps {
  label: string;
  startDate: string;
}

function TimerDisplay({ label, startDate }: TimerDisplayProps) {
  const timer = useRelationshipTimer(startDate);

  const units = [
    { value: timer.years, label: "Anos" },
    { value: timer.months, label: "Meses" },
    { value: timer.days, label: "Dias" },
    { value: timer.hours, label: "Horas" },
    { value: timer.minutes, label: "Min" },
    { value: timer.seconds, label: "Seg" },
  ];

  return (
    <div className="text-center">
      <p className="text-sm md:text-base text-muted-foreground mb-4 font-sans">
        {label}
      </p>
      <div className="flex flex-wrap justify-center gap-2 md:gap-3">
        {units.map((unit, i) => (
          <motion.div
            key={unit.label}
            className="bg-white rounded-xl shadow-sm border border-blush-100 px-3 py-3 md:px-4 md:py-4 min-w-[60px] md:min-w-[72px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <span className="block text-2xl md:text-3xl font-bold text-burgundy font-serif tabular-nums">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="block text-xs text-muted-foreground mt-1">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function RelationshipTimer() {
  return (
    <SectionWrapper id="timer">
      <SectionHeading title={siteData.timerSectionTitle} />
      <div className="flex flex-col gap-10 md:gap-12">
        {siteData.timers.map((timer, index) => (
          <TimerDisplay
            key={index}
            label={timer.label}
            startDate={timer.startDate}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
