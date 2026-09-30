import { useEffect, DependencyList } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface UseGsapScrollTriggerOptions {
  selector?: string;
  yOffset?: number;
  duration?: number;
  startThreshold?: string;
  staggerChildren?: boolean;
}

/**
 * Custom hook to initialize GSAP ScrollTrigger 'fade-in-up' animations
 * for section containers across the application.
 */
export function useGsapScrollTrigger(
  dependencies: DependencyList = [],
  options: UseGsapScrollTriggerOptions = {}
) {
  const {
    selector = '.gsap-section-reveal',
    yOffset = 45,
    duration = 1.0,
    startThreshold = 'top 85%',
  } = options;

  useEffect(() => {
    // Respect reduced motion preference for accessibility
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      const elements = document.querySelectorAll<HTMLElement>(selector);
      elements.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    // Scoped context to allow clean teardown on unmount or re-render
    const ctx = gsap.context(() => {
      const sections = document.querySelectorAll<HTMLElement>(selector);

      sections.forEach((section) => {
        // Kill existing triggers on this element to prevent duplicates
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === section) {
            st.kill();
          }
        });

        // Check if element is already in the initial viewport (e.g. Hero)
        const rect = section.getBoundingClientRect();
        const isInInitialView = rect.top < window.innerHeight * 0.75;

        if (isInInitialView) {
          // Smooth immediate fade-in-up for sections already visible in the viewport
          gsap.fromTo(
            section,
            {
              opacity: 0,
              y: Math.min(yOffset, 30),
            },
            {
              opacity: 1,
              y: 0,
              duration: duration * 0.85,
              ease: 'power3.out',
              delay: 0.1,
              clearProps: 'transform',
            }
          );
        } else {
          // Scroll-triggered cinematic fade-in-up
          gsap.fromTo(
            section,
            {
              opacity: 0,
              y: yOffset,
            },
            {
              opacity: 1,
              y: 0,
              duration: duration,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: startThreshold,
                toggleActions: 'play none none none',
                once: true,
              },
              onComplete: () => {
                // Clear transform property to maintain clean CSS stacking context for dropdowns/modals
                gsap.set(section, { clearProps: 'transform' });
              },
            }
          );
        }
      });
    });

    // Refresh triggers slightly after DOM paints and any dynamic images/fonts settle
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [selector, yOffset, duration, startThreshold, ...dependencies]);

  return {
    refresh: () => ScrollTrigger.refresh(),
  };
}

export { gsap, ScrollTrigger };
