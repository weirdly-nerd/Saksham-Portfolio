export type ProjectCategory = 'ALL' | 'REELS' | 'FILMMAKING' | 'EDITING' | 'CINEMATIC' | 'SOCIAL MEDIA';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  year: string;
  duration: string;
  client?: string;
  aspectRatio: '9:16' | '16:9' | '4:5';
  thumbnail: string;
  videoUrl?: string; // MP4, YouTube, Vimeo, or HTML5 video
  description: string;
  tags: string[];
  colorGradingNote?: string;
  soundDesignNote?: string;
  highlight?: boolean;
  isEmbed?: boolean;
  platform?: 'direct' | 'instagram' | 'youtube' | 'vimeo' | 'unknown';
}

export interface ExperienceItem {
  id: string;
  year: string;
  title: string;
  focus: string;
  description: string;
  type: 'Creative & Video' | 'Freelance' | 'Exploration' | 'Collab / Event';
}

export interface MilestoneItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  badge?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  bgAccent: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceRange: string;
  badge?: string;
  tagline: string;
  idealFor: string;
  features: string[];
  ctaLabel: string;
  isPopular?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
}

export interface AssetMap {
  heroGoldenHour: string;
  aboutSweater: string;
  experiencePodium: string;
  identityBlazer: string;
  skylineEvening: string;
}
