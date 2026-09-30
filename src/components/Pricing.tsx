import React from 'react';
import { PRICING_TIERS, PRICING_DISCLAIMER } from '../data/pricing';
import { ArrowUpRight, Check, Info } from 'lucide-react';

interface PricingProps {
  onSelectTier?: (tierName: string) => void;
}

export default function Pricing({ onSelectTier }: PricingProps) {
  const handleQuoteClick = (tierName: string) => {
    if (onSelectTier) {
      onSelectTier(tierName);
    }
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="pricing"
      className="relative w-full py-24 sm:py-32 bg-[#F2F2F2] text-[#1A1A1A] overflow-hidden border-t-2 border-[#1A1A1A]"
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b-2 border-[#1A1A1A]">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 font-bold">
                08 // SERVICE MENU &amp; RATES
              </span>
              <span className="font-mono text-xs opacity-40">[COMMISSION SCHEDULE]</span>
            </div>

            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#1A1A1A] leading-[0.9]">
              <span className="block uppercase">
                LET&apos;S
              </span>
              <span className="font-serif-display italic block font-light text-[#1A1A1A]/80">
                CREATE SOMETHING.
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-serif-display italic text-lg text-[#1A1A1A] mb-2 font-medium">
              Simple pricing for creators, brands and storytellers.
            </p>
            <p className="font-sans text-xs sm:text-sm text-[#1A1A1A]/70 font-normal leading-relaxed">
              Transparent starting rates. Every project is crafted with direct personal attention from Saksham.
            </p>
          </div>
        </div>

        {/* Creative Studio Service Menu Cards (Geometric Balance) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isDark = tier.isPopular;
            return (
              <div
                key={tier.id}
                className={`group relative p-7 sm:p-8 flex flex-col justify-between border-2 border-[#1A1A1A] transition-all duration-300 ${
                  isDark
                    ? 'bg-[#1A1A1A] text-[#F2F2F2] shadow-[10px_10px_0px_#1A1A1A] -translate-y-1'
                    : 'bg-[#FFFFFF] text-[#1A1A1A] shadow-[6px_6px_0px_#1A1A1A]'
                }`}
              >
                {/* Badge if Popular or Bundle */}
                {tier.badge && (
                  <div className={`absolute -top-3.5 right-6 px-3 py-1 font-mono text-[9px] tracking-widest uppercase font-bold border ${
                    isDark
                      ? 'bg-[#F2F2F2] text-[#1A1A1A] border-[#1A1A1A]'
                      : 'bg-[#1A1A1A] text-[#F2F2F2] border-[#1A1A1A]'
                  }`}>
                    {tier.badge}
                  </div>
                )}

                <div>
                  {/* Header */}
                  <div className={`pb-6 mb-6 border-b-2 ${isDark ? 'border-[#F2F2F2]/20' : 'border-[#1A1A1A]'}`}>
                    <span className={`font-mono text-xs tracking-widest uppercase font-bold block mb-1 ${isDark ? 'text-[#F2F2F2]/50' : 'opacity-40'}`}>
                      SERVICE TIER
                    </span>
                    <h3 className="text-2xl font-black uppercase tracking-tight">
                      {tier.name}
                    </h3>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-mono text-3xl sm:text-4xl font-bold">
                        {tier.priceRange}
                      </span>
                      <span className={`text-xs ${isDark ? 'text-[#F2F2F2]/60' : 'text-[#1A1A1A]/60'}`}>
                        starting range
                      </span>
                    </div>

                    <p className={`font-serif-display italic text-xs mt-2 leading-relaxed ${isDark ? 'text-[#F2F2F2]/80' : 'text-[#1A1A1A]/70'}`}>
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Target audience */}
                  <div className={`mb-6 p-3 border ${
                    isDark
                      ? 'bg-[#2A2A2A] border-[#F2F2F2]/20 text-[#F2F2F2]'
                      : 'bg-[#F2F2F2] border-[#1A1A1A] text-[#1A1A1A]'
                  }`}>
                    <span className="text-[10px] font-mono uppercase tracking-wider block mb-0.5 opacity-60 font-bold">
                      IDEAL APPLICATION:
                    </span>
                    <p className="text-xs leading-tight">
                      {tier.idealFor}
                    </p>
                  </div>

                  {/* Feature Bullet List */}
                  <div className="space-y-3 mb-8">
                    <span className="text-[10px] font-mono uppercase tracking-wider block mb-2 opacity-50 font-bold">
                      INCLUDED SPECIFICATIONS:
                    </span>
                    {tier.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5 text-xs leading-snug">
                        <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleQuoteClick(tier.name)}
                  id={`pricing-quote-${tier.id}`}
                  className={`w-full py-3.5 border-2 font-mono text-xs tracking-widest uppercase font-bold flex items-center justify-center gap-2 transition-all duration-200 ${
                    isDark
                      ? 'bg-[#F2F2F2] text-[#1A1A1A] border-[#F2F2F2] hover:bg-transparent hover:text-[#F2F2F2]'
                      : 'bg-[#1A1A1A] text-[#F2F2F2] border-[#1A1A1A] hover:bg-transparent hover:text-[#1A1A1A]'
                  }`}
                >
                  <span>GET A QUOTE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Important Disclaimer Notice */}
        <div className="mt-12 p-4 bg-[#E0E0E0] border border-[#1A1A1A] flex items-center gap-3 text-xs text-[#1A1A1A] font-mono leading-relaxed max-w-2xl mx-auto text-center justify-center">
          <Info className="w-4 h-4 shrink-0" />
          <span>{PRICING_DISCLAIMER}</span>
        </div>

      </div>
    </section>
  );
}
