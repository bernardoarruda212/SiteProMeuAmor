import { HeroSection } from "@/components/sections/HeroSection";
import { RelationshipTimer } from "@/components/sections/RelationshipTimer";
import { Timeline } from "@/components/sections/Timeline";
import { PhotoGallery } from "@/components/sections/PhotoGallery";
import { OurSong } from "@/components/sections/OurSong";
import { LoveMap } from "@/components/sections/LoveMap";
import { Quiz } from "@/components/sections/Quiz";
import { LoveLetter } from "@/components/sections/LoveLetter";
import { LoveCoupons } from "@/components/sections/LoveCoupons";
import { BucketList } from "@/components/sections/BucketList";
import { Footer } from "@/components/sections/Footer";
import { FloatingNav } from "@/components/shared/FloatingNav";
import { MusicToggle } from "@/components/shared/MusicToggle";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <FloatingNav />
      <MusicToggle />

      <HeroSection />
      <RelationshipTimer />
      <Timeline />
      <PhotoGallery />
      <OurSong />
      <LoveMap />
      <Quiz />
      <LoveLetter />
      <LoveCoupons />
      <BucketList />
      <Footer />
    </main>
  );
}
