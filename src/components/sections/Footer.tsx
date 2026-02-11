"use client";

import { Heart } from "lucide-react";
import { siteData } from "@/data/data";

export function Footer() {
  return (
    <footer className="py-8 text-center">
      <p className="text-sm text-muted-foreground flex items-center justify-center gap-1.5">
        {siteData.footerText}
        <Heart className="w-4 h-4 text-burgundy fill-burgundy animate-pulse-heart inline" />
        {siteData.authorName}
      </p>
      <p className="text-xs text-muted-foreground/60 mt-2">
        {new Date().getFullYear()} &middot; {siteData.coupleName}
      </p>
    </footer>
  );
}
