'use client';

import { useEffect } from 'react';

export default function SmoothScroll() {
  useEffect(() => {
    // Intercept in-page hash links for smooth scrolling
    const handleHashClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const link = e.target?.closest?.("a[href*='#']");
      if (!link || (link.target && link.target !== '_self')) return;

      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.search !== window.location.search ||
        url.hash.length < 2
      ) {
        return;
      }

      const hashId = decodeURIComponent(url.hash.slice(1));
      const targetElement = document.getElementById(hashId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', url.hash);
      }
    };

    window.addEventListener('click', handleHashClick);
    return () => window.removeEventListener('click', handleHashClick);
  }, []);

  return null;
}
