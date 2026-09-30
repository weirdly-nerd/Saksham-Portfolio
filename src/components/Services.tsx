import React, { useState } from 'react';
import { SERVICES } from '../data/services';
import { ArrowUpRight, Check } from 'lucide-react';

export default function Services() {
  const [activeIdx, setActiveIdx] = useState<number>(1); // Default highlight on Cinematic Reels

  return (
    <section
      id="services"
      className="relative w-full py-24 sm:py-32 bg-[#F2F2F2] text-[#1A1A1A] overflow-hidden border-t-2 border-[#1A1A1A] gsap-section-reveal"
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b-2 border-[#1A1A1A]">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 block mb-2 font-bold">
              02 // CAPABILITIES &amp; LAB
            </span>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#1A1A1A] leading-[0.9]">
              <span className="block uppercase">
                WHAT
              </span>
              <span className="font-serif-display italic block font-light text-[#1A1A1A]/80">
                CAN I DO?
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-sans text-sm sm:text-base text-[#1A1A1A]/70 leading-relaxed font-normal">
              Operating at the intersection of mathematical precision, narrative pacing, and organic visual emotion. From initial hook to final master.
            </p>
          </div>
        </div>

        {/* Geometric Balance Index List */}
        <div className="border-t border-[#1A1A1A]/30">
          {SERVICES.map((service, idx) => {
            const isCurrent = activeIdx === idx;
            return (
              <div
                key={service.number}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                data-cursor="DISCOVER"
                className={`group border-b border-[#1A1A1A] transition-all duration-200 py-6 sm:py-7 cursor-pointer ${
                  isCurrent
                    ? 'bg-[#1A1A1A] text-[#F2F2F2] px-4 sm:px-6'
                    : 'hover:bg-[#E5E5E5] px-2 sm:px-4 text-[#1A1A1A]'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  
                  {/* Title & Index */}
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className={`font-mono text-xs sm:text-sm tracking-widest ${isCurrent ? 'text-[#F2F2F2]/60' : 'opacity-40'}`}>
                      {service.number}
                    </span>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight">
                      {service.title}
                    </h3>
                  </div>

                  {/* Tagline / Subtitle */}
                  <div className="lg:max-w-xs xl:max-w-sm">
                    <p className={`font-serif-display italic text-sm ${isCurrent ? 'text-[#F2F2F2]/90' : 'text-[#1A1A1A]/70'}`}>
                      {service.tagline}
                    </p>
                  </div>

                  {/* Indicator Marker */}
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-[10px] uppercase tracking-widest ${isCurrent ? 'text-[#F2F2F2]/70' : 'opacity-40'}`}>
                      {isCurrent ? 'SELECTED' : 'EXPLORE'}
                    </span>
                    <div className={`w-3 h-3 ${isCurrent ? 'bg-[#F2F2F2] rotate-45' : 'border border-[#1A1A1A] group-hover:bg-[#1A1A1A]'}`} />
                  </div>
                </div>

                {/* Expanded Details */}
                <div
                  className={`mt-4 pt-4 border-t ${isCurrent ? 'border-[#F2F2F2]/20 block' : 'border-[#1A1A1A]/20 hidden lg:hidden'} grid grid-cols-1 md:grid-cols-12 gap-6`}
                >
                  <div className="md:col-span-6">
                    <p className={`text-xs sm:text-sm leading-relaxed ${isCurrent ? 'text-[#F2F2F2]/80' : 'text-[#1A1A1A]/80'}`}>
                      {service.description}
                    </p>
                  </div>

                  <div className="md:col-span-6">
                    <div className="flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-mono border ${
                            isCurrent
                              ? 'bg-[#2A2A2A] border-[#F2F2F2]/40 text-[#F2F2F2]'
                              : 'bg-[#FFFFFF] border-[#1A1A1A] text-[#1A1A1A]'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
