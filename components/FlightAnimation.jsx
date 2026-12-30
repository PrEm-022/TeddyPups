'use client';

import React, { useRef, useEffect, useId } from 'react';

export default function FlightAnimation({ label = 'A plane flying puppies from Korea to Dubai' }) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const planeRef = useRef(null);
  const clipId = useId();

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    const plane = planeRef.current;
    if (!container || !path || !plane) return;

    // Check reduced motion preference (also updates live if user toggles OS setting)
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const totalLen = path.getTotalLength();
    let lastTransform = '';
    let lastOpacity = '';
    let rafId = 0;

    const updatePlane = () => {
      rafId = 0;
      if (motionQuery.matches) {
        const pt = path.getPointAtLength(totalLen * 0.62);
        const tf = `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(-18)`;
        if (lastTransform !== tf) {
          lastTransform = tf;
          plane.setAttribute('transform', tf);
        }
        if (lastOpacity !== '1') {
          lastOpacity = '1';
          plane.style.opacity = '1';
        }
        return;
      }

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Scroll progress tracking: offset ["start 95%", "end 25%"]
      const start = windowHeight * 0.95;
      const end = windowHeight * 0.25;
      const rawProgress = (start - rect.top) / Math.max(1, start - end + rect.height);
      const progress = Math.min(1, Math.max(0, rawProgress));

      const curLen = Math.min(totalLen, Math.max(0, progress * totalLen));
      const pt = path.getPointAtLength(curLen);
      const ptNext = path.getPointAtLength(Math.min(totalLen, curLen + 1));
      const ptPrev = path.getPointAtLength(Math.max(0, curLen - 1));
      const angle = (180 * Math.atan2(ptNext.y - ptPrev.y, ptNext.x - ptPrev.x)) / Math.PI;

      const tf = `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`;
      if (lastTransform !== tf) {
        lastTransform = tf;
        plane.setAttribute('transform', tf);
      }
      const op = String(Math.min(1, Math.max(0, (progress - 0.11) / 0.06)));
      if (lastOpacity !== op) {
        lastOpacity = op;
        plane.style.opacity = op;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updatePlane);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    motionQuery.addEventListener('change', schedule);
    updatePlane();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motionQuery.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div ref={containerRef} className="tp-flight">
      <svg viewBox="0 0 660 300" role="img" aria-label={label}>
        <defs>
          <clipPath id={clipId}>
            <circle r="25" />
          </clipPath>
        </defs>
        <path
          ref={pathRef}
          d="M40 250 C 170 40, 470 20, 620 168"
          className="tp-flight__route"
        />
        <circle cx="40" cy="250" r="7" className="tp-flight__dot" />
        <circle cx="620" cy="168" r="7" className="tp-flight__dot" />
        <text x="40" y="284" textAnchor="middle" className="tp-flight__label">
          Korea
        </text>
        <text x="620" y="202" textAnchor="middle" className="tp-flight__label">
          Dubai
        </text>
        <g ref={planeRef} transform="translate(410 70)">
          <g transform="translate(-126 -78)">
            <path d="M28 60 L8 26 L34 26 L60 54 Z" className="tp-flight__wing" />
            <path
              d="M108 112 L142 156 L172 156 L158 112 Z"
              className="tp-flight__wing tp-flight__wing--far"
            />
            <path
              d="M20 80 C20 52 52 44 80 44 L168 44 C200 44 224 60 232 80 C224 100 200 112 168 112 L80 112 C52 112 20 104 20 80 Z"
              className="tp-flight__body"
            />
            <path d="M104 44 L138 2 L168 2 L154 44 Z" className="tp-flight__wing" />
            <path d="M206 64 C215 67 221 73 224 80" className="tp-flight__line" />
          </g>
        </g>
      </svg>
    </div>
  );
}
