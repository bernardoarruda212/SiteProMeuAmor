export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
  aspectRatio: "portrait" | "landscape" | "square";
}

export interface MapLocation {
  lat: number;
  lng: number;
  title: string;
  description: string;
  emoji: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  funFact?: string;
}

export interface LoveCoupon {
  id: string;
  title: string;
  icon: string;
  backMessage: string;
  redeemCode?: string;
}

export interface BucketListItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface TimerConfig {
  label: string;
  startDate: string;
}

export interface SiteData {
  coupleName: string;
  partnerName: string;
  authorName: string;
  timers: TimerConfig[];
  heroTitle: string;
  heroSubtitle: string;
  heroBackgroundImage: string;
  timerSectionTitle: string;
  timelineSectionTitle: string;
  timeline: TimelineEvent[];
  gallerySectionTitle: string;
  gallery: GalleryPhoto[];
  songSectionTitle: string;
  spotifyEmbedUrl: string;
  mapSectionTitle: string;
  mapCenter: [number, number];
  mapZoom: number;
  locations: MapLocation[];
  quizSectionTitle: string;
  quizStartButtonText: string;
  quiz: QuizQuestion[];
  couponsSectionTitle: string;
  coupons: LoveCoupon[];
  bucketListSectionTitle: string;
  bucketList: BucketListItem[];
  loveLetterTitle: string;
  loveLetterContent: string;
  footerText: string;
  sections: { id: string; label: string }[];
}
