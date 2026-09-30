import React from 'react';
import { motion } from 'motion/react';
import { Film, Eye, Sparkles, SlidersHorizontal } from 'lucide-react';
import { AssetMap } from '../types';

interface AboutProps {
  assets: AssetMap;
}

export default function About({ assets }: AboutProps) {
  return (
    <section
      id="about"
      className="relative w-full py-24 sm:py-32 bg-[#ffffff] text-[#1d1d1f] overflow-hidden border-t border-[#e0e0e0] gsap-section-reveal"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-10 pb-4 border-b border-[#e0e0e0]">
          <span className="font-mono text-xs tracking-[0.3em] text-[#1d1d1f] uppercase font-bold">
            01 // IDENTITY &amp; CRAFT
          </span>
          <span className="text-xs font-mono opacity-40">[RESEARCH &amp; FOUNDATION]</span>
        </div>

        {/* Asymmetric Structural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Key Principles */}
          <div className="lg:col-span-5 flex flex-col">
            <h2 className="text-6xl sm:text-7xl md:text-8xl font-semibold tracking-tighter text-[#1d1d1f] leading-[0.88] select-none">
              <span className="block uppercase">
                WHO
              </span>
              <span className="font-serif-display italic block font-light text-[#1d1d1f]/80">
                AM I?
              </span>
            </h2>

            {/* Creative Pillars (Geometric Balance layout) */}
            <div className="mt-12 space-y-4 pt-8 border-t border-[#e0e0e0]">
              <div className="p-5 bg-[#FFFFFF] border border-[#e0e0e0] flex items-start gap-4">
                <div className="w-9 h-9 bg-[#1d1d1f] text-[#ffffff] flex items-center justify-center shrink-0">
                  <Eye className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#1d1d1f]">
                    VISUAL RETENTION HOOKS
                  </h4>
                  <p className="text-xs text-[#1d1d1f]/70 mt-1 leading-relaxed font-sans">
                    The first 2 seconds decide everything. I cut openings that stop the scroll.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-[#FFFFFF] border border-[#e0e0e0] flex items-start gap-4">
                <div className="w-9 h-9 bg-[#1d1d1f] text-[#ffffff] flex items-center justify-center shrink-0">
                  <Film className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#1d1d1f]">
                    CINEMATIC PACING &amp; RHYTHM
                  </h4>
                  <p className="text-xs text-[#1d1d1f]/70 mt-1 leading-relaxed font-sans">
                    Every cut lands on beat. Tension builds, then breaks.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-[#FFFFFF] border border-[#e0e0e0] flex items-start gap-4">
                <div className="w-9 h-9 bg-[#1d1d1f] text-[#ffffff] flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#1d1d1f]">
                    ATMOSPHERIC COLOR &amp; SOUND
                  </h4>
                  <p className="text-xs text-[#1d1d1f]/70 mt-1 leading-relaxed font-sans">
                    Warm color, layered sound. You feel inside the frame, not outside it.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Portrait (IMAGE 4) + Expanded Copy */}
          <div className="lg:col-span-7 flex flex-col gap-8 lg:border-l lg:border-[#e0e0e0] lg:pl-10">
            
            {/* Lead Narrative Copy */}
            <div className="space-y-6">
              <p className="font-serif-display italic text-2xl sm:text-3xl text-[#1d1d1f] leading-snug font-light">
                &ldquo;I&apos;m Saksham Tiwari. I turn raw footage into stories people finish watching.&rdquo;
              </p>

              <div className="font-sans text-sm sm:text-base text-[#1d1d1f]/80 space-y-4 leading-relaxed">
                <p>
                  Most videos get skipped. The ones that hold come down to three things: <strong className="text-[#1d1d1f] font-bold">frame selection</strong>, <strong className="text-[#1d1d1f] font-bold">rhythm</strong>, and <strong className="text-[#1d1d1f] font-bold">visual intention</strong>.
                </p>
                <p>
                  I cut 30-second reels, teasers, and short films. Warm film color, tight sound, cuts that land on beat — built for phones first.
                </p>
              </div>
            </div>

            {/* Asymmetric Portrait Card (Cream Sweater / Studio Portrait) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pt-4">
              <div className="sm:col-span-7 relative group">
                <div className="relative aspect-[4/5] overflow-hidden border border-[#e0e0e0] bg-[#1d1d1f]">
                  <img
                    src={assets.aboutSweater}
                    alt="Portrait of Saksham Tiwari"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Corner bracket */}
                  <div className="absolute top-0 right-0 w-12 h-12 border-l border-b border-[#ffffff] opacity-40 pointer-events-none" />

                  <div className="absolute bottom-2 left-2 right-2 p-2 bg-[#1d1d1f]/90 text-[#ffffff] flex items-center justify-between text-[9px] font-mono tracking-widest pointer-events-none">
                    <span>STUDIO FRAME // NO. 04</span>
                    <span>CREATIVE DISCIPLINE</span>
                  </div>
                </div>
              </div>

              {/* Storytelling Quote Card (Geometric Balance gray block) */}
              <div className="sm:col-span-5 flex flex-col justify-between p-6 bg-[#f5f5f7] border border-[#e0e0e0] h-full">
                <div>
                  <div className="w-3 h-3 bg-[#1d1d1f] rotate-45 mb-4" />
                  <p className="font-serif-display italic text-lg text-[#1d1d1f] leading-relaxed mb-3">
                    &ldquo;A cut isn&apos;t just removing dead time. A cut is where the spectator breathes.&rdquo;
                  </p>
                  <span className="font-mono text-[10px] tracking-[0.25em] font-bold text-[#1d1d1f] uppercase block">
                    — SAKSHAM TIWARI
                  </span>
                </div>
                
                <div className="mt-8 pt-4 border-t border-[#e0e0e0] flex items-center justify-between text-xs font-mono text-[#1d1d1f]">
                  <span className="opacity-50">DISCIPLINES:</span>
                  <span className="font-bold">REELS / EDIT / FILM</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
