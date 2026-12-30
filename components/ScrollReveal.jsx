'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Select elements that participate in the storybook reveal system
    const selector = '[data-reveal], .tp-sketch, .tp-ticket, .tp-photowall, .tp-board, .tp-paper';
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => {
        el.setAttribute('data-revealed', 'true');
        el.classList.add('is-revealed');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '60px 0px 60px 0px',
        threshold: 0.05,
      }
    );

    // Batch all layout reads before any DOM writes to avoid forced synchronous reflow on route switch
    const vh = window.innerHeight;
    const toReveal = [];
    const toArm = [];

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        toReveal.push(el);
      } else {
        toArm.push(el);
      }
    });

    toReveal.forEach((el) => {
      el.setAttribute('data-revealed', 'true');
      el.classList.add('is-revealed');
    });

    toArm.forEach((el) => {
      el.setAttribute('data-armed', 'true');
      observer.observe(el);
    });

    // Safety fallback to reveal any remaining armed elements
    const fallbackTimer = setTimeout(() => {
      elements.forEach((el) => {
        if (!el.hasAttribute('data-revealed')) {
          el.setAttribute('data-revealed', 'true');
          el.classList.add('is-revealed');
        }
      });
    }, 1200);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
