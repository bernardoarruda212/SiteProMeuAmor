"use client";

import { cn } from "@/lib/utils";

interface SoundWaveBarProps {
  delay?: number;
  className?: string;
}

export function SoundWaveBar({ delay = 0, className }: SoundWaveBarProps) {
  return (
    <div
      className={cn("w-1 bg-blush-400 rounded-full animate-wave", className)}
      style={{
        animationDelay: `${delay}s`,
        minHeight: "8px",
      }}
    />
  );
}
