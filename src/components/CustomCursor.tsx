import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer / desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, select, textarea, [data-cursor]');
      
      if (interactive) {
        setIsHovered(true);
        const customText = interactive.getAttribute('data-cursor');
        setCursorText(customText || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="pointer-events-none fixed z-50 transition-transform duration-75 ease-out will-change-transform"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        left: 0,
        top: 0
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 border border-[#1A1A1A] flex items-center justify-center transition-all duration-200 ease-out ${
          isHovered
            ? cursorText
              ? 'w-16 h-16 bg-[#1A1A1A] text-[#F2F2F2] scale-100 shadow-[2px_2px_0px_rgba(0,0,0,0.3)]'
              : 'w-10 h-10 bg-[#1A1A1A]/10 scale-110'
            : 'w-3.5 h-3.5 bg-[#1A1A1A] scale-100'
        }`}
      >
        {cursorText && (
          <span className="text-[9px] font-mono tracking-widest font-bold uppercase text-[#F2F2F2]">
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
}
