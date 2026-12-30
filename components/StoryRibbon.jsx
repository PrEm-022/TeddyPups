'use client';

import { useRef, useEffect } from 'react';

export default function StoryRibbon() {
  const ref = useRef(null);
  const bandRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const band = bandRef.current;
    if (!el || !band) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (motionQuery.matches) {
        band.style.transform = 'scaleY(1)';
        return;
      }
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.3;
      const total = Math.max(1, el.offsetHeight - window.innerHeight + start);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / total));
      band.style.transform = `scaleY(${progress.toFixed(4)})`;
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    motionQuery.addEventListener('change', schedule);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motionQuery.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="tp-ribbon">
      <div className="tp-ribbon__track">
        <div ref={bandRef} className="tp-ribbon__band" style={{ transform: 'scaleY(0)' }} />
      </div>
    </div>
  );
}
