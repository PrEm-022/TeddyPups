'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

function getHeaderOffset() {
  const headerH = document.getElementById('site-header')?.offsetHeight ?? 76;
  return -(headerH + 16);
}

export default function LenisProvider({ children }) {
  const lenisRef = useRef(null);
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    const anchorsConfig = { offset: getHeaderOffset() };

    const lenis = new Lenis({
      autoRaf: true,
      autoResize: true,
      lerp: 0.12,
      smoothWheel: true,
      syncTouch: false,
      smoothKeyboard: true,
      respectReducedMotion: true,
      stopInertiaOnNavigate: true,
      anchors: anchorsConfig,
    });

    lenisRef.current = lenis;

    const handleResize = () => {
      anchorsConfig.offset = getHeaderOffset();
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Stop stale inertia and sync Lenis on App Router navigation without delaying routing
  useEffect(() => {
    if (pathname === prevPathRef.current) return;
    prevPathRef.current = pathname;

    const lenis = lenisRef.current;
    if (!lenis) return;

    lenis.reset();

    if (window.location.hash.length > 1) {
      const hashId = decodeURIComponent(window.location.hash.slice(1));
      const rafId = requestAnimationFrame(() => {
        const target = document.getElementById(hashId);
        if (target && lenisRef.current) {
          lenisRef.current.scrollTo(target, {
            offset: getHeaderOffset(),
            immediate: lenisRef.current.prefersReducedMotion,
          });
        }
      });
      return () => cancelAnimationFrame(rafId);
    }
  }, [pathname]);

  return children ?? null;
}
