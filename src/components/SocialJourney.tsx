import React from 'react';
import { Instagram, ArrowUpRight, Film, Camera } from 'lucide-react';

export default function SocialJourney() {
  return (
    <section
      id="social"
      className="relative w-full py-24 sm:py-32 bg-[#F2F2F2] text-[#1A1A1A] overflow-hidden border-t-2 border-[#1A1A1A] gsap-section-reveal"
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A1A1A] text-[#F2F2F2] font-mono text-xs uppercase tracking-widest mb-4 font-bold">
            <span>INSTAGRAM CREATIVE DIARIES</span>
          </div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter text-[#1A1A1A] leading-[0.9]">
            <span className="block uppercase">
              FOLLOW THE
            </span>
            <span className="font-serif-display italic block font-light text-[#1A1A1A]/80">
              JOURNEY
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#1A1A1A]/70 font-normal mt-4 max-w-xl mx-auto leading-relaxed">
            Behind-the-scenes timelines, color grading breakdowns, unreleased cinematic cuts, and daily visual experiments across two specialized channels.
          </p>
        </div>

        {/* Dual Instagram Channels Showcase (Geometric Balance) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Channel 1: @cinemawithsakshamm */}
          <div className="group relative p-8 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center">
                  <Film className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-[#F2F2F2] border border-[#1A1A1A] font-mono text-[10px] text-[#1A1A1A] tracking-wider uppercase font-bold">
                  CINEMA • REELS
                </span>
              </div>

              <span className="font-mono text-xs tracking-widest uppercase font-bold block mb-1 opacity-50">
                PRIMARY EDITORIAL CHANNEL
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1A1A1A] mb-3">
                @cinemawithsakshamm
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed mb-6">
                Dedicated to cinematic reels, pacing masterclasses, speed ramping transitions, sound sync breakdowns, and high-retention video edits.
              </p>
            </div>

            <a
              href="https://instagram.com/cinemawithsakshamm"
              target="_blank"
              rel="noopener noreferrer"
              id="follow-cinemawithsakshamm-btn"
              className="inline-flex items-center justify-center gap-2.5 w-full py-4 bg-[#1A1A1A] text-[#F2F2F2] border-2 border-[#1A1A1A] font-mono text-xs tracking-widest uppercase font-bold hover:bg-transparent hover:text-[#1A1A1A] transition-all"
            >
              <Instagram className="w-4 h-4" />
              <span>FOLLOW @cinemawithsakshamm</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Channel 2: @skywithsakshamm */}
          <div className="group relative p-8 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center">
                  <Camera className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-[#F2F2F2] border border-[#1A1A1A] font-mono text-[10px] text-[#1A1A1A] tracking-wider uppercase font-bold">
                  ATMOSPHERE • FRAMES
                </span>
              </div>

              <span className="font-mono text-xs tracking-widest uppercase font-bold block mb-1 opacity-50">
                VISUAL IDENTITY &amp; EXPLORATION
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1A1A1A] mb-3">
                @skywithsakshamm
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed mb-6">
                Atmospheric golden-hour compositions, sky photography, color grading experiments, and behind-the-lens visual vignettes.
              </p>
            </div>

            <a
              href="https://instagram.com/skywithsakshamm"
              target="_blank"
              rel="noopener noreferrer"
              id="follow-skywithsakshamm-btn"
              className="inline-flex items-center justify-center gap-2.5 w-full py-4 bg-transparent text-[#1A1A1A] border-2 border-[#1A1A1A] font-mono text-xs tracking-widest uppercase font-bold hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-all"
            >
              <Instagram className="w-4 h-4" />
              <span>FOLLOW @skywithsakshamm</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
