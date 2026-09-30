import { Project } from '../types';

export interface SampleReelPreset {
  id: string;
  name: string;
  category: 'REELS' | 'CINEMATIC' | 'EDITING' | 'FILMMAKING' | 'SOCIAL MEDIA';
  aspectRatio: '9:16' | '16:9';
  duration: string;
  thumbnail: string;
  videoUrl: string;
  description: string;
  tags: string[];
  colorGradingNote: string;
  soundDesignNote: string;
  client: string;
}

export const SAMPLE_REEL_PRESETS: SampleReelPreset[] = [
  {
    id: 'preset-golden-hour-reel',
    name: 'Sunset Golden Hour Vertical Reel',
    category: 'REELS',
    aspectRatio: '9:16',
    duration: '00:30',
    thumbnail: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=900&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-silhouette-of-a-man-in-front-of-a-sunset-42867-large.mp4',
    description: 'High-energy vertical reel featuring cinematic golden hour light flare, speed ramp transitions, and punchy visual pacing.',
    tags: ['Reel', 'Speed Ramp', 'Sunset', 'Color Grade'],
    colorGradingNote: 'Warm amber highlight push with Kodak 2383 film emulsion contrast',
    soundDesignNote: 'Subtle ambient breeze with crisp transient drop on beat hit',
    client: '@cinemawithsakshamm'
  },
  {
    id: 'preset-fashion-lifestyle',
    name: 'Fashion & Urban Streetwear Reel',
    category: 'SOCIAL MEDIA',
    aspectRatio: '9:16',
    duration: '00:25',
    thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-modeling-a-stylish-beige-coat-42777-large.mp4',
    description: 'Dynamic editorial reel engineered for 3-second retention hook, micro-zoom impacts, and clean typographic overlays.',
    tags: ['Lifestyle', 'Retention Hook', 'Typography', 'Whip Pan'],
    colorGradingNote: 'Clean desaturated pastel tones with protected skin tones',
    soundDesignNote: 'Camera shutter mechanical clicks and low-end 808 hits',
    client: 'Creator Collab'
  },
  {
    id: 'preset-rhythm-sync',
    name: 'Guitar Plucks Beat-Sync Edit',
    category: 'EDITING',
    aspectRatio: '9:16',
    duration: '00:45',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=900&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-playing-the-acoustic-guitar-42547-large.mp4',
    description: 'Frame-accurate rhythm edit showing micro-cuts aligned to musical transients, subtle zoom pulses, and seamless loop design.',
    tags: ['Sound Sync', 'Micro Cuts', 'Loop', 'Beat Match'],
    colorGradingNote: 'Warm studio tungsten palette with rich acoustic shadows',
    soundDesignNote: 'Multi-track acoustic stereo resonance and tactile string scrapes',
    client: 'Creative Spec'
  },
  {
    id: 'preset-urban-night',
    name: 'Nocturnal City Glow Cinematic',
    category: 'CINEMATIC',
    aspectRatio: '16:9',
    duration: '01:15',
    thumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-night-skyline-of-a-city-with-traffic-lights-42938-large.mp4',
    description: 'Atmospheric slow-burn cinematic exploring night light trails, neon signs, and urban high-rises in deep scarlet and charcoal tones.',
    tags: ['Urban', 'Night Grade', 'Slow Burn', 'Color Correction'],
    colorGradingNote: 'Cyan shadow push with glowing crimson building accents',
    soundDesignNote: 'Deep subterranean urban hum and spatial city siren echoes',
    client: '@skywithsakshamm'
  },
  {
    id: 'preset-drone-landscape',
    name: 'Aerial Canyon Horizon Exploration',
    category: 'FILMMAKING',
    aspectRatio: '16:9',
    duration: '02:00',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-sky-in-a-sunset-26070-large.mp4',
    description: 'Wide panoramic narrative piece with sweeping drone orbits, sun glares, and majestic natural plateau topography.',
    tags: ['Drone', '2.39:1 Aspect', 'Cinematic', 'Landscape'],
    colorGradingNote: 'Soft film highlight rolloff and gentle golden hour mids',
    soundDesignNote: 'Cello drone chord, spatial wind ambience, and heartbeat motif',
    client: 'Independent Film'
  },
  {
    id: 'preset-runner-motion',
    name: 'Night Runner Kinetic Motion Reel',
    category: 'REELS',
    aspectRatio: '9:16',
    duration: '00:50',
    thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=900&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-runs-past-ground-level-shot-of-the-city-at-night-42939-large.mp4',
    description: 'High-adrenaline ground-level tracking shot with shutter angle motion blur and kinetic sound effects.',
    tags: ['Kinetic', 'Ground Level', 'Sound Foley', 'Reel'],
    colorGradingNote: 'High-contrast monochrome mids with punchy streetlamp highlights',
    soundDesignNote: 'Footsteps slapping wet asphalt with heavy rhythmic breathing',
    client: '@cinemawithsakshamm'
  }
];
