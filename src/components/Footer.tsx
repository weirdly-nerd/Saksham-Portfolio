import React from 'react';
import { ArrowUp, Instagram, Mail, Phone, Lock, ShieldCheck } from 'lucide-react';

interface FooterProps {
  isOwner?: boolean;
  onOpenOwnerLogin?: () => void;
}

export default function Footer({ isOwner = false, onOpenOwnerLogin }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#1A1A1A] text-[#F2F2F2] pt-20 pb-12 overflow-hidden border-t-2 border-[#1A1A1A] gsap-section-reveal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Massive Monogram / Display Name */}
        <div className="border-b border-[#F2F2F2]/20 pb-12 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[#F2F2F2] select-none">
                SAKSHAM TIWARI
              </h2>
              <p className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#F2F2F2]/60 mt-2 font-bold">
                AN EDITOR &amp; FILM MAKER // 2026
              </p>
            </div>

            {/* Back to top */}
            <button
              onClick={scrollToTop}
              id="footer-back-to-top-btn"
              className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#F2F2F2] hover:opacity-60 transition-opacity py-2 font-bold uppercase"
            >
              <span>BACK TO TOP</span>
              <div className="w-8 h-8 border border-[#F2F2F2] flex items-center justify-center">
                <ArrowUp className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>
        </div>

        {/* Quick Nav & Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16 text-xs">
          
          {/* Col 1: Brand philosophy */}
          <div className="space-y-3">
            <span className="font-mono tracking-widest uppercase font-bold block opacity-50">
              VISUAL PHILOSOPHY
            </span>
            <p className="font-sans text-[#F2F2F2]/70 leading-relaxed font-normal">
              Operating with geometric discipline, mathematical timing, and analog organic emotion. Every cut exists for a reason.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2">
            <span className="font-mono tracking-widest uppercase font-bold block mb-2 opacity-50">
              NAVIGATION
            </span>
            <div className="grid grid-cols-2 gap-2 font-mono text-[#F2F2F2]/80">
              <a href="#hero" className="hover:text-[#FFFFFF] transition-colors">01. HOME</a>
              <a href="#about" className="hover:text-[#FFFFFF] transition-colors">02. ABOUT</a>
              <a href="#services" className="hover:text-[#FFFFFF] transition-colors">03. SERVICES</a>
              <a href="#work" className="hover:text-[#FFFFFF] transition-colors">04. WORK</a>
              <a href="#experience" className="hover:text-[#FFFFFF] transition-colors">05. TIMELINE</a>
              <a href="#process" className="hover:text-[#FFFFFF] transition-colors">06. PROCESS</a>
              <a href="#contact" className="hover:text-[#FFFFFF] transition-colors">07. CONTACT</a>
            </div>
          </div>

          {/* Col 3: Social channels */}
          <div className="space-y-2">
            <span className="font-mono tracking-widest uppercase font-bold block mb-2 opacity-50">
              INSTAGRAM CHANNELS
            </span>
            <div className="space-y-2 font-mono text-[#F2F2F2]/80">
              <a
                href="https://instagram.com/cinemawithsakshamm"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#FFFFFF] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@cinemawithsakshamm</span>
              </a>
              <a
                href="https://instagram.com/skywithsakshamm"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#FFFFFF] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@skywithsakshamm</span>
              </a>
            </div>
          </div>

          {/* Col 4: Direct contact */}
          <div className="space-y-2">
            <span className="font-mono tracking-widest uppercase font-bold block mb-2 opacity-50">
              DIRECT REACH
            </span>
            <div className="space-y-2 font-mono text-[#F2F2F2]/80">
              <a
                href="tel:6262680497"
                className="flex items-center gap-2 hover:text-[#FFFFFF] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 6262680497</span>
              </a>
              <a
                href="mailto:kt370958@gmail.com"
                className="flex items-center gap-2 hover:text-[#FFFFFF] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>kt370958@gmail.com</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Rights & Quotation */}
        <div className="pt-8 border-t border-[#F2F2F2]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#F2F2F2]/60">
          <div>
            &copy; 2026 SAKSHAM TIWARI. ALL RIGHTS RESERVED.
          </div>

          <div className="italic font-serif-display text-sm text-[#F2F2F2]/80 text-center">
            &ldquo;Made with frames, cuts &amp; a little obsession.&rdquo;
          </div>

          <div className="flex items-center gap-4 tracking-widest uppercase font-bold text-[10px]">
            <span>LOCATION: INDIA // GLOBAL</span>
            {onOpenOwnerLogin && (
              <button
                type="button"
                onClick={onOpenOwnerLogin}
                className="opacity-40 hover:opacity-100 transition-opacity flex items-center gap-1 uppercase hover:text-white"
                title="Creator & Owner Access Portal"
              >
                {isOwner ? (
                  <>
                    <ShieldCheck className="w-3 h-3 text-green-400" />
                    <span className="text-green-400">OWNER ACTIVE</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3 h-3" />
                    <span>OWNER ACCESS</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
}
