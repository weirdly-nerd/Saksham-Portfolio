import React, { useState } from 'react';
import { SERVICES } from '../data/services';
import { ArrowUpRight, Check } from 'lucide-react';

export default function Services() {
  const [activeIdx, setActiveIdx] = useState<number>(1); // Default highlight on Cinematic Reels

  return (
    <section
      id="services"
      className="relative w-full py-24 sm:py-32 bg-[#ffffff] text-[#1d1d1f] overflow-hidden border-t border-[#e0e0e0] gsap-section-reveal"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b border-[#e0e0e0]">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 block mb-2 font-bold">
              02 // CAPABILITIES &amp; LAB
            </span>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tighter text-[#1d1d1f] leading-[0.9]">
              <span className="block uppercase">
                WHAT
              </span>
              <span className="font-serif-display italic block font-light text-[#1d1d1f]/80">
                CAN I DO?
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-sans text-sm sm:text-base text-[#1d1d1f]/70 leading-relaxed font-normal">
              Editing, color, and sound — from hook to master, cut for the feed it lives on.
            </p>
          </div>
        </div>

        {/* Geometric Balance Index List */}
        <div className="border-t border-[#e0e0e0]/30">
          {SERVICES.map((service, idx) => {
            const isCurrent = activeIdx === idx;
            return (
              <div
                key={service.number}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                data-cursor="DISCOVER"
                className={`group border-b border-[#e0e0e0] transition-all duration-200 py-6 sm:py-7 cursor-pointer ${
                  isCurrent
                    ? 'bg-[#272729] text-white rounded-[18px] px-4 sm:px-6'
                    : 'hover:bg-[#f5f5f7] px-2 sm:px-4 text-[#1d1d1f]'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  
                  {/* Title & Index */}
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className={`font-mono text-xs sm:text-sm tracking-widest ${isCurrent ? 'text-[#ffffff]/60' : 'opacity-40'}`}>
                      {service.number}
                    </span>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight">
                      {service.title}
                    </h3>
                  </div>

                  {/* Tagline / Subtitle */}
                  <div className="lg:max-w-xs xl:max-w-sm">
                    <p className={`font-serif-display italic text-sm ${isCurrent ? 'text-[#ffffff]/90' : 'text-[#1d1d1f]/70'}`}>
                      {service.tagline}
                    </p>
                  </div>

                  {/* Indicator Marker */}
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-[10px] uppercase tracking-widest ${isCurrent ? 'text-[#ffffff]/70' : 'opacity-40'}`}>
                      {isCurrent ? 'SELECTED' : 'EXPLORE'}
                    </span>
                    <div className={`w-3 h-3 ${isCurrent ? 'bg-[#ffffff] rotate-45' : 'border border-[#e0e0e0] group-hover:bg-[#1d1d1f]'}`} />
                  </div>
                </div>

                {/* Expanded Details */}
                <div
                  className={`mt-4 pt-4 border-t ${isCurrent ? 'border-[#ffffff]/20 block' : 'border-[#e0e0e0]/20 hidden lg:hidden'} grid grid-cols-1 md:grid-cols-12 gap-6`}
                >
                  <div className="md:col-span-6">
                    <p className={`text-xs sm:text-sm leading-relaxed ${isCurrent ? 'text-[#ffffff]/80' : 'text-[#1d1d1f]/80'}`}>
                      {service.description}
                    </p>
                  </div>

                  <div className="md:col-span-6">
                    <div className="flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-mono rounded-full border ${
                            isCurrent
                              ? 'bg-[#2A2A2A] border-[#ffffff]/40 text-white'
                              : 'bg-white border-[#e0e0e0] text-[#1d1d1f]'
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
