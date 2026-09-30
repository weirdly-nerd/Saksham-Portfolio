import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Camera, Lock, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenAssetManager: () => void;
  isOwner?: boolean;
  onOpenOwnerLogin?: () => void;
}

export default function Navbar({ onOpenAssetManager, isOwner = false, onOpenOwnerLogin }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState<number[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Triple-click brand logo shortcut to trigger Owner Access
  const handleLogoClick = (e: React.MouseEvent) => {
    const now = Date.now();
    const updated = [...logoClicks.filter((t) => now - t < 1500), now];
    setLogoClicks(updated);

    if (updated.length >= 3) {
      e.preventDefault();
      setLogoClicks([]);
      onOpenOwnerLogin?.();
    }
  };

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
            ? 'py-4 bg-[#F2F2F2]/95 backdrop-blur-md border-b-2 border-[#1A1A1A] shadow-sm'
            : 'py-6 bg-transparent border-b border-[#1A1A1A]/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand identity with triple-click owner shortcut */}
          <a
            href="#hero"
            id="brand-logo-link"
            onClick={handleLogoClick}
            className="group flex flex-col focus:outline-none cursor-pointer"
            title="Saksham Tiwari Portfolio"
          >
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50 mb-0.5">
              STUDIO / EDITORIAL
            </span>
            <span className="font-black text-xl sm:text-2xl tracking-tighter leading-none text-[#1A1A1A] group-hover:opacity-75 transition-opacity">
              SAKSHAM TIWARI
            </span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-bold tracking-widest uppercase text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:border-b-2 hover:border-[#1A1A1A] pb-1 transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side controls: Owner Access & Contact CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Owner Access Portal Button */}
            {onOpenOwnerLogin && (
              <button
                type="button"
                onClick={onOpenOwnerLogin}
                id="header-owner-login-btn"
                title={isOwner ? "Owner Mode Active (Click to manage or lock)" : "Owner Access (Saksham Login)"}
                className={`flex items-center gap-1.5 px-3 py-2 border-2 border-[#1A1A1A] text-[10px] font-mono font-bold tracking-wider uppercase transition-all shadow-[2px_2px_0px_#1A1A1A] hover:translate-x-[1px] hover:translate-y-[1px] ${
                  isOwner
                    ? 'bg-green-100 text-green-950 border-green-700'
                    : 'bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F2F2F2]'
                }`}
              >
                {isOwner ? (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-green-700" />
                    <span>OWNER ACTIVE</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>OWNER ACCESS</span>
                  </>
                )}
              </button>
            )}

            {/* Photo manager toggle (OWNER ACCESS ONLY) */}
            {isOwner && (
              <button
                onClick={onOpenAssetManager}
                id="asset-manager-header-button"
                title="Manage Portfolio Photos & Placeholders"
                className="p-2 border border-[#1A1A1A] bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-all hidden sm:flex items-center gap-1.5 text-xs font-mono"
              >
                <Camera className="w-3.5 h-3.5" />
                <span className="hidden md:inline text-[10px] font-bold tracking-widest uppercase">Photos</span>
              </button>
            )}

            {/* Quick Contact button */}
            <a
              href="#contact"
              id="header-start-project-btn"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase text-[#F2F2F2] bg-[#1A1A1A] border border-[#1A1A1A] hover:bg-transparent hover:text-[#1A1A1A] transition-all"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              className="w-10 h-10 bg-[#1A1A1A] flex items-center justify-center text-[#F2F2F2] hover:bg-[#333333] transition-colors focus:outline-none lg:hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#F2F2F2] flex flex-col justify-between p-6 sm:p-10 lg:hidden animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40 mb-1">
                STUDIO / LAB
              </span>
              <span className="text-2xl font-black tracking-tighter text-[#1A1A1A]">
                SAKSHAM TIWARI
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 bg-[#1A1A1A] flex items-center justify-center text-[#F2F2F2]"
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
                className="group flex items-baseline justify-between py-2 border-b border-[#1A1A1A]/20 hover:border-[#1A1A1A]"
              >
                <span className="text-xl font-bold uppercase tracking-tight text-[#1A1A1A]">
                  {link.label}
                </span>
                <span className="text-xs font-mono opacity-40">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </div>

          {/* Footer info in mobile drawer */}
          <div className="pt-6 border-t-2 border-[#1A1A1A] flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs font-mono opacity-60">
              <span>INSTAGRAM: @cinemawithsakshamm</span>
              <span>TEL: 6262680497</span>
            </div>
            <div className="flex gap-2">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="flex-1 py-3 text-center bg-[#1A1A1A] text-[#F2F2F2] border border-[#1A1A1A] text-xs font-bold tracking-[0.2em] uppercase hover:bg-transparent hover:text-[#1A1A1A] transition-colors"
              >
                Start A Project
              </a>
              {onOpenOwnerLogin && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenOwnerLogin();
                  }}
                  className={`px-3 py-3 border border-[#1A1A1A] text-xs font-mono font-bold flex items-center justify-center gap-1.5 uppercase ${
                    isOwner ? 'bg-green-100 text-green-950' : 'bg-[#FFFFFF] text-[#1A1A1A]'
                  }`}
                >
                  {isOwner ? <ShieldCheck className="w-3.5 h-3.5 text-green-700" /> : <Lock className="w-3.5 h-3.5" />}
                  <span>Owner</span>
                </button>
              )}
              {isOwner && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAssetManager();
                  }}
                  className="px-3 py-3 border border-[#1A1A1A] bg-[#FFFFFF] text-[#1A1A1A] text-xs font-mono flex items-center justify-center gap-1.5"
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
