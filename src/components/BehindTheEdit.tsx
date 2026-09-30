import React from 'react';
import { AssetMap } from '../types';
import { Clapperboard } from 'lucide-react';

interface BehindTheEditProps {
  assets: AssetMap;
}

export default function BehindTheEdit({ assets }: BehindTheEditProps) {
  return (
    <section
      id="personality"
      className="relative w-full py-24 sm:py-32 bg-[#ffffff] text-[#1d1d1f] overflow-hidden border-t border-[#e0e0e0] gsap-section-reveal"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-12 pb-4 border-b border-[#e0e0e0]">
          <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 font-bold">
            05 // PERSONAL PHILOSOPHY
          </span>
          <span className="font-mono text-xs opacity-40">[MANIFESTO]</span>
        </div>

        {/* Layout: Blazer Portrait (IMAGE 5) + Cinematic Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Blazer Portrait Card (IMAGE 5) */}
          <div className="lg:col-span-5 relative group">
            <div className="relative overflow-hidden border border-[#e0e0e0] bg-[#1d1d1f] p-2">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1d1d1f]">
                <img
                  src={assets.identityBlazer}
                  alt="Portrait of Saksham Tiwari"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Corner bracket */}
                <div className="absolute top-0 right-0 w-12 h-12 border-l border-b border-[#ffffff] opacity-40 pointer-events-none" />

                <div className="absolute bottom-3 left-3 right-3 p-3 bg-[#1d1d1f]/90 text-[#ffffff] flex items-end justify-between pointer-events-none">
                  <div>
                    <span className="block font-mono text-[9px] tracking-[0.25em] text-[#ffffff]/60 uppercase">
                      CREATIVE IDENTITY // NO. 05
                    </span>
                    <span className="block font-serif-display text-lg font-bold text-[#ffffff]">
                      Saksham Tiwari
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-[#ffffff]/80 uppercase">
                    DIRECTOR • EDITOR
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Heading & Poetic Cinematic Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tighter text-[#1d1d1f] leading-[0.9] select-none mb-8">
              <span className="block uppercase">
                BEHIND
              </span>
              <span className="font-serif-display italic block font-light text-[#1d1d1f]/80">
                THE EDIT
              </span>
            </h2>

            {/* Core Poetic Typography Block (Geometric Balance) */}
            <div className="relative pl-6 sm:pl-8 border-l-4 border-[#e0e0e0] my-4 space-y-3">
              <p className="font-serif-display text-2xl sm:text-3xl md:text-4xl text-[#1d1d1f] font-light leading-snug">
                &ldquo;Every frame has a reason.
              </p>
              <p className="font-serif-display italic text-2xl sm:text-3xl md:text-4xl text-[#1d1d1f] font-semibold leading-snug">
                Every cut has a rhythm.&rdquo;
              </p>
            </div>

            {/* Persona Paragraph */}
            <div className="mt-8 font-sans text-sm sm:text-base text-[#1d1d1f]/80 leading-relaxed space-y-4 max-w-xl">
              <p>
                I treat a timeline like a conversation with the viewer. Pacing sets the pulse. Light sets the mood. Sound tells you where you are.
              </p>
              <p>
                I cut for the point where a story feels easy to watch and hard to stop. Creator reel, brand film, or personal cinema, the goal stays fixed: images you remember after the screen goes dark.
              </p>
            </div>

            {/* Signature Block */}
            <div className="mt-8 pt-6 border-t border-[#e0e0e0] flex items-center gap-4">
              <div className="w-11 h-11 bg-[#1d1d1f] text-[#ffffff] flex items-center justify-center shrink-0">
                <Clapperboard className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-base uppercase tracking-tight text-[#1d1d1f]">
                  Saksham Tiwari
                </span>
                <span className="block font-mono text-[10px] tracking-widest text-[#1d1d1f]/60 uppercase">
                  Visual Storyteller &bull; 2026
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
