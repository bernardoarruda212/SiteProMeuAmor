"use client";

import dynamic from "next/dynamic";
import { siteData } from "@/data/data";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MapPin } from "lucide-react";

const MapClientOnly = dynamic(
  () => import("@/components/shared/MapClientOnly"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[350px] md:h-[450px] w-full rounded-2xl bg-blush-50 animate-pulse flex flex-col items-center justify-center gap-3">
        <MapPin className="w-8 h-8 text-blush-300 animate-bounce-gentle" />
        <p className="text-muted-foreground text-sm">Carregando nosso mapa...</p>
      </div>
    ),
  }
);

export function LoveMap() {
  return (
    <SectionWrapper id="map">
      <SectionHeading title={siteData.mapSectionTitle} />
      <div className="rounded-2xl overflow-hidden shadow-md border border-blush-100">
        <MapClientOnly
          center={siteData.mapCenter}
          zoom={siteData.mapZoom}
          locations={siteData.locations}
        />
      </div>
    </SectionWrapper>
  );
}
