"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function ScrollArrow() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      onClick={() => {
        document.getElementById("timer")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      <ChevronDown className="w-8 h-8 text-white/80" />
    </motion.div>
  );
}
