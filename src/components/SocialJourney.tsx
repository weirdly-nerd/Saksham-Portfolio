import React from 'react';
import { Instagram, ArrowUpRight, Film, Camera, Dumbbell } from 'lucide-react';

export default function SocialJourney() {
  return (
    <section
      id="social"
      className="relative w-full py-24 sm:py-32 bg-[#ffffff] text-[#1d1d1f] overflow-hidden border-t border-[#e0e0e0] gsap-section-reveal"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1d1d1f] text-[#ffffff] font-mono text-xs uppercase tracking-widest mb-4 font-bold">
            <span>INSTAGRAM CREATIVE DIARIES</span>
          </div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tighter text-[#1d1d1f] leading-[0.9]">
            <span className="block uppercase">
              FOLLOW THE
            </span>
            <span className="font-serif-display italic block font-light text-[#1d1d1f]/80">
              JOURNEY
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#1d1d1f]/70 font-normal mt-4 max-w-xl mx-auto leading-relaxed">
            Timelines, grade breakdowns, and cuts that never made the feed. Three channels, updated while I work.
          </p>
        </div>

        {/* Instagram Channels Showcase (Geometric Balance) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          
          {/* Channel 1: @cinemawithsakshamm */}
          <div className="group relative p-6 lg:p-7 bg-[#FFFFFF] border border-[#e0e0e0] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-[#1d1d1f] text-[#ffffff] flex items-center justify-center">
                  <Film className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-[#ffffff] border border-[#e0e0e0] font-mono text-[10px] text-[#1d1d1f] tracking-wider uppercase font-bold">
                  CINEMA • REELS
                </span>
              </div>

              <span className="font-mono text-xs tracking-widest uppercase font-bold block mb-1 opacity-50">
                PRIMARY EDITORIAL CHANNEL
              </span>
              <h3 className="text-xl lg:text-2xl font-semibold tracking-tight text-[#1d1d1f] mb-3 break-words">
                @cinemawithsakshamm
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[#1d1d1f]/80 leading-relaxed mb-6">
                Reels, pacing breakdowns, and sound-sync sessions. Watch how an edit gets built, then steal the method.
              </p>
            </div>

            <a
              href="https://instagram.com/cinemawithsakshamm"
              target="_blank"
              rel="noopener noreferrer"
              id="follow-cinemawithsakshamm-btn"
              className="inline-flex items-center justify-center gap-2 w-full py-4 px-3 bg-[#1d1d1f] text-[#ffffff] border border-[#e0e0e0] font-mono text-[11px] lg:text-xs tracking-wider uppercase font-bold hover:bg-transparent hover:text-[#1d1d1f] transition-all"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span className="truncate">FOLLOW @cinemawithsakshamm</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Channel 2: @skywithsakshamm */}
          <div className="group relative p-6 lg:p-7 bg-[#FFFFFF] border border-[#e0e0e0] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-[#1d1d1f] text-[#ffffff] flex items-center justify-center">
                  <Camera className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-[#ffffff] border border-[#e0e0e0] font-mono text-[10px] text-[#1d1d1f] tracking-wider uppercase font-bold">
                  ATMOSPHERE • FRAMES
                </span>
              </div>

              <span className="font-mono text-xs tracking-widest uppercase font-bold block mb-1 opacity-50">
                VISUAL IDENTITY &amp; EXPLORATION
              </span>
              <h3 className="text-xl lg:text-2xl font-semibold tracking-tight text-[#1d1d1f] mb-3 break-words">
                @skywithsakshamm
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[#1d1d1f]/80 leading-relaxed mb-6">
                Golden-hour skies, grade experiments, and frames from behind the lens.
              </p>
            </div>

            <a
              href="https://instagram.com/skywithsakshamm"
              target="_blank"
              rel="noopener noreferrer"
              id="follow-skywithsakshamm-btn"
              className="inline-flex items-center justify-center gap-2 w-full py-4 px-3 bg-transparent text-[#1d1d1f] border border-[#e0e0e0] font-mono text-[11px] lg:text-xs tracking-wider uppercase font-bold hover:bg-[#1d1d1f] hover:text-[#ffffff] transition-all"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span className="truncate">FOLLOW @skywithsakshamm</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Channel 3: @liftbysakshamm */}
          <div className="group relative p-6 lg:p-7 bg-[#FFFFFF] border border-[#e0e0e0] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-[#1d1d1f] text-[#ffffff] flex items-center justify-center">
                  <Dumbbell className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-[#ffffff] border border-[#e0e0e0] font-mono text-[10px] text-[#1d1d1f] tracking-wider uppercase font-bold">
                  FITNESS • DISCIPLINE
                </span>
              </div>

              <span className="font-mono text-xs tracking-widest uppercase font-bold block mb-1 opacity-50">
                TRAINING &amp; LIFESTYLE
              </span>
              <h3 className="text-xl lg:text-2xl font-semibold tracking-tight text-[#1d1d1f] mb-3 break-words">
                @liftbysakshamm
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[#1d1d1f]/80 leading-relaxed mb-6">
                Training sessions, physique progress, and daily discipline outside the edit suite.
              </p>
            </div>

            <a
              href="https://instagram.com/liftbysakshamm"
              target="_blank"
              rel="noopener noreferrer"
              id="follow-liftbysakshamm-btn"
              className="inline-flex items-center justify-center gap-2 w-full py-4 px-3 bg-transparent text-[#1d1d1f] border border-[#e0e0e0] font-mono text-[11px] lg:text-xs tracking-wider uppercase font-bold hover:bg-[#1d1d1f] hover:text-[#ffffff] transition-all"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span className="truncate">FOLLOW @liftbysakshamm</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
