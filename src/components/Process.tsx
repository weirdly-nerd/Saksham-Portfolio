import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/process';
import { Compass, Film, Scissors, Sliders, Send, ArrowRight } from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-5 h-5" />,
  Film: <Film className="w-5 h-5" />,
  Scissors: <Scissors className="w-5 h-5" />,
  Sliders: <Sliders className="w-5 h-5" />,
  Send: <Send className="w-5 h-5" />
};

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(2); // Default on "EDIT"

  return (
    <section
      id="process"
      className="relative w-full py-24 sm:py-32 bg-[#F2F2F2] text-[#1A1A1A] overflow-hidden border-t-2 border-[#1A1A1A] gsap-section-reveal"
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b-2 border-[#1A1A1A]">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 font-bold">
                06 // METHODOLOGY &amp; PIPELINE
              </span>
              <span className="font-mono text-xs opacity-40">[SYSTEM PROTOCOL]</span>
            </div>

            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#1A1A1A] leading-[0.9]">
              <span className="block uppercase">
                HOW I
              </span>
              <span className="font-serif-display italic block font-light text-[#1A1A1A]/80">
                WORK
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-sans text-xs sm:text-sm text-[#1A1A1A]/70 font-normal leading-relaxed">
              A structured 5-stage post-production pipeline built for precision, rapid review loops, and high-retention cinematic results.
            </p>
          </div>
        </div>

        {/* Desktop Horizontal Track (5 Steps) */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative mb-10">
          {PROCESS_STEPS.map((step, idx) => {
            const isSelected = activeStep === idx;
            return (
              <div
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`relative z-10 flex flex-col cursor-pointer transition-all duration-200 p-5 border-2 border-[#1A1A1A] ${
                  isSelected
                    ? 'bg-[#1A1A1A] text-[#F2F2F2] shadow-[6px_6px_0px_#1A1A1A] -translate-y-1'
                    : 'bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#E5E5E5] shadow-[3px_3px_0px_#1A1A1A]'
                }`}
              >
                {/* Step Circle & Number */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-9 h-9 flex items-center justify-center border ${
                      isSelected
                        ? 'bg-[#F2F2F2] text-[#1A1A1A] border-[#F2F2F2]'
                        : 'bg-[#1A1A1A] text-[#F2F2F2] border-[#1A1A1A]'
                    }`}
                  >
                    {ICON_MAP[step.iconName] || <Film className="w-4 h-4" />}
                  </div>
                  <span className={`font-mono text-xs font-bold tracking-widest ${isSelected ? 'text-[#F2F2F2]/60' : 'opacity-40'}`}>
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold uppercase tracking-tight mb-1">
                  {step.title}
                </h3>

                <p className={`text-xs font-serif-display italic mb-3 ${isSelected ? 'text-[#F2F2F2]/80' : 'text-[#1A1A1A]/70'}`}>
                  {step.shortDesc}
                </p>

                <div className={`mt-auto pt-3 border-t flex items-center justify-between text-[10px] font-mono font-bold ${
                  isSelected ? 'border-[#F2F2F2]/30 text-[#F2F2F2]' : 'border-[#1A1A1A]/20 text-[#1A1A1A]'
                }`}>
                  <span>{isSelected ? 'ACTIVE' : 'EXPLORE'}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Step Deep-Dive Highlight (Desktop) */}
        <div className="hidden lg:block p-8 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A]">
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-4 border-r-2 border-[#1A1A1A] pr-6">
              <span className="font-mono text-xs tracking-widest uppercase font-bold block mb-1 opacity-50">
                STAGE {PROCESS_STEPS[activeStep].number} IN DETAIL
              </span>
              <h4 className="text-3xl font-black uppercase tracking-tight text-[#1A1A1A] mb-2">
                {PROCESS_STEPS[activeStep].title}
              </h4>
              <p className="font-serif-display italic text-base text-[#1A1A1A]/70">
                {PROCESS_STEPS[activeStep].shortDesc}
              </p>
            </div>
            <div className="col-span-8">
              <p className="font-sans text-sm sm:text-base text-[#1A1A1A]/80 leading-relaxed font-normal">
                {PROCESS_STEPS[activeStep].details}
              </p>
              <div className="mt-5 pt-4 border-t border-[#1A1A1A] flex items-center gap-6 text-xs font-mono font-bold text-[#1A1A1A]">
                <span>TURNOVER: RAPID</span>
                <span className="opacity-30">/</span>
                <span>COMMUNICATION: DIRECT &amp; CLEAR</span>
                <span className="opacity-30">/</span>
                <span>EXPORT: 9:16 &amp; 16:9 4K DCI</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="p-6 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center">
                    {ICON_MAP[step.iconName] || <Film className="w-4 h-4" />}
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-tight text-[#1A1A1A]">
                    {step.title}
                  </h3>
                </div>
                <span className="font-mono text-xs font-bold text-[#1A1A1A]">
                  {step.number}
                </span>
              </div>

              <p className="font-serif-display italic text-xs text-[#1A1A1A]/70">
                {step.shortDesc}
              </p>

              <p className="font-sans text-xs text-[#1A1A1A]/80 leading-relaxed">
                {step.details}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
