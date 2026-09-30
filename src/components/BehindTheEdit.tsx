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
      className="relative w-full py-24 sm:py-32 bg-[#F2F2F2] text-[#1A1A1A] overflow-hidden border-t-2 border-[#1A1A1A] gsap-section-reveal"
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-12 pb-4 border-b border-[#1A1A1A]">
          <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 font-bold">
            05 // PERSONAL PHILOSOPHY
          </span>
          <span className="font-mono text-xs opacity-40">[MANIFESTO]</span>
        </div>

        {/* Layout: Blazer Portrait (IMAGE 5) + Cinematic Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Blazer Portrait Card (IMAGE 5) */}
          <div className="lg:col-span-5 relative group">
            <div className="relative overflow-hidden border-2 border-[#1A1A1A] bg-[#1A1A1A] p-2 shadow-[8px_8px_0px_#1A1A1A]">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1A1A1A]">
                <img
                  src={assets.identityBlazer}
                  alt="Saksham Tiwari wearing a tailored blazer and black shirt in a warm cinematic portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Corner bracket */}
                <div className="absolute top-0 right-0 w-12 h-12 border-l border-b border-[#F2F2F2] opacity-40 pointer-events-none" />

                <div className="absolute bottom-3 left-3 right-3 p-3 bg-[#1A1A1A]/90 text-[#F2F2F2] flex items-end justify-between pointer-events-none">
                  <div>
                    <span className="block font-mono text-[9px] tracking-[0.25em] text-[#F2F2F2]/60 uppercase">
                      CREATIVE IDENTITY // NO. 05
                    </span>
                    <span className="block font-serif-display text-lg font-bold text-[#F2F2F2]">
                      Saksham Tiwari
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-[#F2F2F2]/80 uppercase">
                    DIRECTOR • EDITOR
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Heading & Poetic Cinematic Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter text-[#1A1A1A] leading-[0.9] select-none mb-8">
              <span className="block uppercase">
                BEHIND
              </span>
              <span className="font-serif-display italic block font-light text-[#1A1A1A]/80">
                THE EDIT
              </span>
            </h2>

            {/* Core Poetic Typography Block (Geometric Balance) */}
            <div className="relative pl-6 sm:pl-8 border-l-4 border-[#1A1A1A] my-4 space-y-3">
              <p className="font-serif-display text-2xl sm:text-3xl md:text-4xl text-[#1A1A1A] font-light leading-snug">
                &ldquo;Every frame has a reason.
              </p>
              <p className="font-serif-display italic text-2xl sm:text-3xl md:text-4xl text-[#1A1A1A] font-semibold leading-snug">
                Every cut has a rhythm.
              </p>
              <p className="font-serif-display text-2xl sm:text-3xl md:text-4xl text-[#1A1A1A] font-light leading-snug">
                And every story deserves its own visual language.&rdquo;
              </p>
            </div>

            {/* Persona Paragraph */}
            <div className="mt-8 font-sans text-sm sm:text-base text-[#1A1A1A]/80 leading-relaxed space-y-4 max-w-xl">
              <p>
                I approach video not just as sequential clips on a software timeline, but as an intimate emotional dialogue with the audience. Pacing dictates heartbeat; lighting dictates atmosphere; audio establishes presence.
              </p>
              <p>
                As an editor and filmmaker, my obsession is finding that singular frequency where storytelling feels effortless yet hypnotic. Whether working with creators, independent brands, or personal cinema, the goal remains the same: create imagery that lingers long after the screen goes dark.
              </p>
            </div>

            {/* Signature Block */}
            <div className="mt-8 pt-6 border-t-2 border-[#1A1A1A] flex items-center gap-4">
              <div className="w-11 h-11 bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center shrink-0">
                <Clapperboard className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-base uppercase tracking-tight text-[#1A1A1A]">
                  Saksham Tiwari
                </span>
                <span className="block font-mono text-[10px] tracking-widest text-[#1A1A1A]/60 uppercase">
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
