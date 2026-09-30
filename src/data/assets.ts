import { AssetMap } from '../types';

/**
 * ASSET CONFIGURATION FOR SAKSHAM TIWARI'S PORTFOLIO
 * 
 * Saksham's uploaded photographs are mapped to specific narrative roles:
 * - IMAGE 1: Skyline at dusk/dark evening with red architectural illumination
 * - IMAGE 2: Saksham in white puffer jacket + sunglasses, warm golden-hour city background (HERO)
 * - IMAGE 3: Saksham in dark blue suit & white shirt at podium / microphone (EXPERIENCE)
 * - IMAGE 4: Saksham in cream / off-white quarter-zip sweater in warm studio (WHO I AM)
 * - IMAGE 5: Saksham in tailored blazer and black shirt in warm cinematic portrait (BEHIND THE EDIT)
 * 
 * You can easily replace any URL below with a local path (e.g. '/assets/my-photo.jpg')
 * or paste a direct image URL.
 */

export const DEFAULT_ASSETS: AssetMap = {
  // Hero: Saksham in white jacket + sunglasses at golden hour overlooking city
  heroGoldenHour: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
  
  // Who I am / Intro: Saksham in warm cream sweater in studio
  aboutSweater: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
  
  // Experience / Personality: Saksham at podium in navy suit speaking at conference
  experiencePodium: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200&auto=format&fit=crop',
  
  // Creative identity / Behind the edit: Saksham in blazer + black shirt warm portrait
  identityBlazer: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
  
  // Visual transition / Background: Cinematic city skyline illuminated in red at night
  skylineEvening: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1600&auto=format&fit=crop'
};

const STORAGE_KEY = 'saksham_portfolio_custom_assets_v1';

export function getStoredAssets(): AssetMap {
  if (typeof window === 'undefined') return DEFAULT_ASSETS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ASSETS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_ASSETS, ...parsed };
  } catch {
    return DEFAULT_ASSETS;
  }
}

export function saveCustomAssets(assets: Partial<AssetMap>): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getStoredAssets();
    const updated = { ...current, ...assets };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('saksham_assets_updated'));
  } catch (err) {
    console.error('Failed to save custom assets to localStorage:', err);
  }
}
