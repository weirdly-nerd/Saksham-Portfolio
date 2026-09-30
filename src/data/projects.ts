import { Project } from '../types';

/**
 * SAKSHAM TIWARI — SELECTED WORK DATA
 * 
 * Replace these placeholder objects with your real projects, video URLs,
 * and thumbnails. Supports MP4 videos, YouTube, Vimeo, or external streams.
 */
export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-01',
    title: 'PROJECT 01 — CINEMATIC GOLDEN HOUR REEL',
    category: 'REELS',
    year: '2026',
    duration: '00:30',
    client: 'Creative Spec / Reel',
    aspectRatio: '9:16',
    thumbnail: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=900&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-silhouette-of-a-man-in-front-of-a-sunset-42867-large.mp4',
    description: 'High-retention cinematic short-form edit featuring dynamic speed-ramping, warm golden-hour color grading, and tight rhythmic sound design synced to acoustic beats.',
    tags: ['Reel', 'Speed Ramping', 'Sound Sync', 'Color Grade'],
    colorGradingNote: 'Kodak 2383 film LUT base with warm amber highlight lift',
    soundDesignNote: 'Subtle ambient wind, riser build-up, and tactile bass drop impact'
  },
  {
    id: 'proj-02',
    title: 'PROJECT 02 — URBAN NIGHT ARCHITECTURE',
    category: 'CINEMATIC',
    year: '2026',
    duration: '01:15',
    client: 'Visual Exploration',
    aspectRatio: '16:9',
    thumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-night-skyline-of-a-city-with-traffic-lights-42938-large.mp4',
    description: 'Moody, slow-burn atmospheric film piece capturing nocturnal city rhythms, car light trails, and illuminated high-rises in deep scarlet and charcoal tones.',
    tags: ['Cinematic', 'Atmospheric', 'Slow Burn', 'Color Correction'],
    colorGradingNote: 'Split toning: cool cyan shadows with glowing crimson architectural mids',
    soundDesignNote: 'Distant urban sirens, subterranean rumble, and warm vinyl crackle',
    highlight: true
  },
  {
    id: 'proj-03',
    title: 'PROJECT 03 — FASHION & LIFESTYLE NARRATIVE',
    category: 'SOCIAL MEDIA',
    year: '2025',
    duration: '00:25',
    client: 'Creator Collab',
    aspectRatio: '9:16',
    thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-modeling-a-stylish-beige-coat-42777-large.mp4',
    description: 'Fast-paced editorial reel for lifestyle creator. Engineered with attention-grabbing 1.5-second opening hook, kinetic typography overlays, and seamless whip transitions.',
    tags: ['Social Hook', 'Kinetic Text', 'Lifestyle', 'Whip Pan'],
    colorGradingNote: 'Clean desaturated earthy tones with skin tone isolation',
    soundDesignNote: 'Crisp shutter clicks, paper tear textures, punchy 808 transient sync'
  },
  {
    id: 'proj-04',
    title: 'PROJECT 04 — SHORT FILM / CONCEPTUAL TEASER',
    category: 'FILMMAKING',
    year: '2025',
    duration: '02:10',
    client: 'Independent Short',
    aspectRatio: '16:9',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-sky-in-a-sunset-26070-large.mp4',
    description: 'Narrative storytelling exercise combining wide-angle framing, silence tension builds, and visual motif repetitions to evoke deep emotional resonance.',
    tags: ['Filmmaking', 'Narrative', 'Aspect Ratio 2.39:1', 'Soundscape'],
    colorGradingNote: 'Low contrast cinematic film look with intentional soft highlights',
    soundDesignNote: 'Minimalist cello drone, heartbeat pulse, and room reverb design'
  },
  {
    id: 'proj-05',
    title: 'PROJECT 05 — RHYTHMIC MUSIC EDIT',
    category: 'EDITING',
    year: '2026',
    duration: '00:45',
    client: 'Personal Project',
    aspectRatio: '9:16',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=900&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-playing-the-acoustic-guitar-42547-large.mp4',
    description: 'Precision cut-on-action sequence demonstrating micro-cuts, frame-accurate drum hit matches, subtle zoom pulses, and seamless loop design.',
    tags: ['Beat Sync', 'Micro-Cuts', 'Sound Design', 'Loop'],
    colorGradingNote: 'High contrast warm amber studio warmth',
    soundDesignNote: 'Acoustic pluck accents layered with stereo risers'
  },
  {
    id: 'proj-06',
    title: 'PROJECT 06 — TRAVEL CINEMATIC DIARY',
    category: 'CINEMATIC',
    year: '2025',
    duration: '00:50',
    client: 'Travel / Creator',
    aspectRatio: '9:16',
    thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=900&auto=format&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-runs-past-ground-level-shot-of-the-city-at-night-42939-large.mp4',
    description: 'Immersive visual journey with motion blur transitions, 3D camera tracker titles, natural Foley environment layering, and golden sunlight flares.',
    tags: ['Travel', 'Natural Light', 'Sound Foley', 'Transitions'],
    colorGradingNote: 'Rich sun-kissed golden hour tone with preserved natural greens',
    soundDesignNote: 'Wind rustle, gravel footsteps, atmospheric bird calls in spatial stereo'
  }
];
