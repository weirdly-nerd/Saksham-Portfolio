import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Camera } from 'lucide-react';

interface NavbarProps {
  onOpenAssetManager: () => void;
  isOwner?: boolean;
}

export default function Navbar({ onOpenAssetManager, isOwner = false }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#hero' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SERVICES', href: '#services' },
    { label: 'WORK', href: '#work' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'PROCESS', href: '#process' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-2 bg-white/80 backdrop-blur-xl border-b border-[#e0e0e0]'
            : 'py-4 bg-transparent border-b border-[#e0e0e0]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand identity */}
          <a
            href="#hero"
            id="brand-logo-link"
            className="group flex flex-col focus:outline-none cursor-pointer"
            title="Saksham Tiwari Portfolio"
          >
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50 mb-0.5">
              STUDIO / EDITORIAL
            </span>
            <span className="font-semibold text-xl sm:text-2xl tracking-tighter leading-none text-[#1d1d1f] group-hover:opacity-75 transition-opacity">
              SAKSHAM TIWARI
            </span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-semibold tracking-wider uppercase text-[#1d1d1f]/60 hover:text-[#0066cc] pb-1 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side controls: Contact CTA (+ Photos in owner mode) */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Photo manager toggle (OWNER ACCESS ONLY) */}
            {isOwner && (
              <button
                onClick={onOpenAssetManager}
                id="asset-manager-header-button"
                title="Manage Portfolio Photos & Placeholders"
                className="p-2 border border-[#e0e0e0] bg-[#FFFFFF] text-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-[#ffffff] transition-all hidden sm:flex items-center gap-1.5 text-xs font-mono"
              >
                <Camera className="w-3.5 h-3.5" />
                <span className="hidden md:inline text-[10px] font-bold tracking-widest uppercase">Photos</span>
              </button>
            )}

            {/* Quick Contact button */}
            <a
              href="#contact"
              id="header-start-project-btn"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2 text-[12px] font-semibold uppercase text-white bg-[#0066cc] rounded-full hover:bg-[#0071e3] active:scale-95 transition-all"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              className="w-10 h-10 bg-[#1d1d1f] rounded-lg flex items-center justify-center text-white hover:bg-[#333333] active:scale-95 transition-all focus:outline-none lg:hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#ffffff] flex flex-col justify-between p-6 sm:p-10 lg:hidden animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-[#e0e0e0] pb-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40 mb-1">
                STUDIO / LAB
              </span>
              <span className="text-2xl font-semibold tracking-tighter text-[#1d1d1f]">
                SAKSHAM TIWARI
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 bg-[#1d1d1f] rounded-lg flex items-center justify-center text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Links list */}
          <div className="flex flex-col space-y-4 py-8 overflow-y-auto">
            {navLinks.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleLinkClick}
                className="group flex items-baseline justify-between py-2 border-b border-[#e0e0e0]/20 hover:border-[#e0e0e0]"
              >
                <span className="text-xl font-bold uppercase tracking-tight text-[#1d1d1f]">
                  {link.label}
                </span>
                <span className="text-xs font-mono opacity-40">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </div>

          {/* Footer info in mobile drawer */}
          <div className="pt-6 border-t border-[#e0e0e0] flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs font-mono opacity-60">
              <span>INSTAGRAM: @cinemawithsakshamm</span>
              <span>TEL: 6262680497</span>
            </div>
            <div className="flex gap-2">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="flex-1 py-3 text-center bg-[#0066cc] text-white rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#0071e3] active:scale-[0.98] transition-all"
              >
                Start A Project
              </a>
              {isOwner && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAssetManager();
                  }}
                  className="px-3 py-3 border border-[#e0e0e0] bg-[#FFFFFF] text-[#1d1d1f] text-xs font-mono flex items-center justify-center gap-1.5"
                >
                  <Camera className="w-4 h-4" />
                  <span>Photos</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
