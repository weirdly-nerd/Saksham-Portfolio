import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Play, Sparkles } from 'lucide-react';
import { AssetMap } from '../types';

interface HeroProps {
  assets: AssetMap;
  onOpenAssetManager: () => void;
  isOwner?: boolean;
}

export default function Hero({ assets, onOpenAssetManager, isOwner = false }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#ffffff] text-[#1d1d1f] pt-24 sm:pt-28 pb-10 gsap-section-reveal"
    >
      {/* Background Subtle Dot Grid Pattern */}

      {/* Top Architectural Spec Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e0e0e0] pb-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <div className="w-2.5 h-2.5 bg-[#1d1d1f]" />
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#1d1d1f]">
              CREATIVE DIRECTION &amp; POST-PRODUCTION // 2026
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex items-center gap-4 text-[10px] sm:text-xs font-mono tracking-widest text-[#1d1d1f]/70"
          >
            <span>4K DCI • 24 FPS</span>
            <span className="opacity-30">/</span>
            <span>HIGH RETENTION REELS</span>
            <span className="opacity-30">/</span>
            <span>IND &bull; GLOBAL</span>
          </motion.div>
        </div>
      </div>

      {/* Main Structural Grid (Geometric Balance) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Main Typography Column (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
            
            {/* Minimal Eyebrow Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-4 flex items-center gap-3"
            >
              <div className="w-6 h-[2px] bg-[#1d1d1f]" />
              <p className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#1d1d1f]/60">
                VIDEO EDITOR FOR CREATORS &amp; BRANDS
              </p>
            </motion.div>

            {/* Oversized High-Impact Typography: SAKSHAM TIWARI */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="leading-[0.85] select-none"
            >
              <h1 className="flex flex-col text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[8.5rem] font-semibold tracking-tighter text-[#1d1d1f]">
                <span className="uppercase block">
                  SAKSHAM
                </span>
                <span className="font-serif-display font-light italic leading-none text-[#1d1d1f]/90 hover:opacity-75 transition-opacity">
                  TIWARI
                </span>
              </h1>
            </motion.div>

            {/* Subtitle & Concept Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 sm:mt-8 space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[#1d1d1f] rotate-45" />
                <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-[#1d1d1f]">
                  AN EDITOR &amp; FILM MAKER
                </p>
              </div>

              <p className="font-sans text-sm sm:text-base text-[#1d1d1f]/80 max-w-xl leading-relaxed font-normal">
                I cut reels and short films to sound. Timed frames, paced edits, graded mood. The first 2 seconds decide if anyone keeps watching.
              </p>
            </motion.div>

            {/* Interactive Geometric Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                id="hero-explore-work-btn"
                data-cursor="PLAY"
                className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#0066cc] text-white rounded-full font-mono text-[12px] font-semibold tracking-[0.15em] uppercase transition-all duration-200 hover:bg-[#0071e3] active:scale-95"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>WATCH SELECTED WORK</span>
              </a>

              <a
                href="#services"
                id="hero-view-services-btn"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-transparent text-[#0066cc] border border-[#0066cc] rounded-full font-mono text-[12px] font-semibold tracking-[0.15em] uppercase hover:bg-[#0066cc] hover:text-white active:scale-95 transition-all duration-200"
              >
                <span>SEE SERVICES</span>
              </a>
            </motion.div>
          </div>

          {/* Golden-Hour Portrait Centerpiece Frame (5 Cols - Architectural Framed Box) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
            className="lg:col-span-5 relative order-1 lg:order-2"
          >
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none group bg-white p-2 border border-[#e0e0e0] rounded-[18px] shadow-[3px_5px_30px_0_rgba(0,0,0,0.22)]">
              
              {/* Photo Frame with 3:4 Aspect Ratio */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1d1d1f] rounded-[12px]">
                <img
                  src={assets.heroGoldenHour}
                  alt="Portrait of Saksham Tiwari"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center filter contrast-[1.05] brightness-[0.96] transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="eager"
                />

                {/* Geometric corner bracket accent */}
                <div className="absolute top-0 right-0 w-16 h-16 border-l border-b border-[#ffffff] opacity-40 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-r border-t border-[#ffffff] opacity-40 pointer-events-none" />

                {/* Technical HUD Overlay */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[9px] font-mono text-[#ffffff] tracking-widest pointer-events-none bg-[#1d1d1f]/70 px-2 py-1">
                  <span className="flex items-center gap-1.5 font-bold">
                    <span className="w-1.5 h-1.5 bg-red-500 animate-pulse" />
                    REC [24 FPS]
                  </span>
                  <span>ISO 400 • 35MM</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 p-3 bg-[#1d1d1f]/85 text-[#ffffff] flex items-end justify-between pointer-events-none">
                  <div>
                    <span className="block text-[8px] font-mono tracking-[0.25em] text-[#ffffff]/60 uppercase">
                      PORTRAIT NO. 01
                    </span>
                    <span className="block font-serif-display text-base font-bold text-[#ffffff]">
                      Saksham Tiwari
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#ffffff]/80">
                    GOLDEN HOUR
                  </span>
                </div>
              </div>

              {/* Photo customizer trigger (OWNER ACCESS ONLY) */}
              {isOwner && (
                <button
                  onClick={onOpenAssetManager}
                  title="Replace with your own photograph"
                  className="w-full mt-2 py-2 bg-[#f5f5f7] text-[#1d1d1f] rounded-full font-mono text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 hover:bg-[#e0e0e0] transition-colors"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>CONFIGURE PORTFOLIO PHOTOS</span>
                </button>
              )}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom Geometric Spec Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#e0e0e0] pt-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 mb-1 block">
              SPECIALIZATION
            </span>
            <p className="text-sm font-bold text-[#1d1d1f]">
              Reels &amp; Cinema
            </p>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 mb-1 block">
              LOCATION
            </span>
            <p className="text-sm font-bold text-[#1d1d1f]">
              India / Remote
            </p>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 mb-1 block">
              DELIVERABLES
            </span>
            <p className="text-sm font-bold text-[#1d1d1f]">
              9:16 &amp; 16:9 4K
            </p>
          </div>

          <div className="flex items-end justify-between sm:justify-end">
            <a
              href="#about"
              id="hero-scroll-explore-link"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#1d1d1f] hover:opacity-60 transition-opacity"
            >
              <span>EXPLORE</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
