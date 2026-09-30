import { PricingTier } from '../types';

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'short-reels',
    name: 'SHORT REELS',
    priceRange: '₹399 – ₹799',
    tagline: 'Ideal for concise, high-energy clips up to ~30 seconds.',
    idealFor: 'Quick visual hooks, lifestyle snippets, and rapid social updates',
    features: [
      'Videos up to ~30 seconds',
      'Basic rhythmic editing & cuts',
      'Clean cinematic transitions',
      'Music synchronization to beat',
      'Basic color correction',
      'Simple captions / minimal text',
      'Optimized 9:16 export for Instagram'
    ],
    ctaLabel: 'GET A QUOTE FOR SHORT REEL'
  },
  {
    id: 'advanced-reels',
    name: 'ADVANCED REELS',
    priceRange: '₹1,199 – ₹4,999',
    badge: 'MOST POPULAR',
    isPopular: true,
    tagline: 'Premium, high-retention visual storytelling with full post-production.',
    idealFor: 'Creators, commercial brands, and filmmakers needing standout polish',
    features: [
      'Advanced multi-layer timeline editing',
      'Cinematic transitions & speed ramping',
      'Atmospheric sound design & custom Foley FX',
      'Bespoke color grading & film look',
      'Motion graphics & kinetic typography',
      'Dynamic styled subtitles & hooks',
      'Intentional narrative pacing & emotional arc',
      'Advanced visual effects where required'
    ],
    ctaLabel: 'GET A QUOTE FOR ADVANCED REEL'
  },
  {
    id: 'bundle-package',
    name: '10 REELS BUNDLE',
    priceRange: '15–20% DISCOUNT',
    badge: 'CREATOR VALUE',
    tagline: 'Comprehensive monthly content engine with consistent visual signature.',
    idealFor: 'Consistent content calendar, series production, and brand growth',
    features: [
      'Pack of 10 fully edited reels',
      'Consistent editing style & brand look',
      'Streamlined batch workflow & reviews',
      'Priority turnaround & scheduling',
      '15–20% bundled package discount',
      'Content calendar pacing advice',
      'Full audio & color grade uniformity'
    ],
    ctaLabel: 'INQUIRE ABOUT 10-REEL BUNDLE'
  }
];

export const PRICING_DISCLAIMER =
  'Final pricing may vary depending on footage quality, complexity, duration, and specific creative requirements.';
