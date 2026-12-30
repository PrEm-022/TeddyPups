'use client';

import React, { useRef, useEffect, useId } from 'react';

export default function FlightPathAirplane({
  photo = '/media/gAaGwoGej2g6/5523e884dd/b942a5_50f0ae67c9ff437d911597d52a9e63b3-mv2.jpg',
  label = 'A plane bringing a Korean Teacup Maltipoo puppy from Korea to Dubai'
}) {
  const containerRef = useRef(null);
  const routeRef = useRef(null);
  const planeGroupRef = useRef(null);
  const totalLenRef = useRef(0);
  const lastTransformRef = useRef('');
  const lastOpacityRef = useRef('');
  const clipId = useId();

  useEffect(() => {
    const container = containerRef.current;
    const route = routeRef.current;
    const plane = planeGroupRef.current;
    if (!container || !route || !plane) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    totalLenRef.current = route.getTotalLength();

    const updatePlane = (progress) => {
      const totalLen = totalLenRef.current;
      if (!totalLen) return;
      const l = Math.min(totalLen, Math.max(0, progress * totalLen));
      const pt = route.getPointAtLength(l);
      const ptNext = route.getPointAtLength(Math.min(totalLen, l + 1));
      const ptPrev = route.getPointAtLength(Math.max(0, l - 1));
      const angleDeg = (180 * Math.atan2(ptNext.y - ptPrev.y, ptNext.x - ptPrev.x)) / Math.PI;

      const transformVal = `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`;
      if (lastTransformRef.current !== transformVal) {
        lastTransformRef.current = transformVal;
        plane.setAttribute('transform', transformVal);
      }
      const opacityVal = String(Math.min(1, Math.max(0, (progress - 0.11) / 0.06)));
      if (lastOpacityRef.current !== opacityVal) {
        lastOpacityRef.current = opacityVal;
        plane.style.opacity = opacityVal;
      }
    };

    let rafId = 0;
    const computeProgress = () => {
      rafId = 0;
      if (motionQuery.matches) {
        updatePlane(0.62);
        return;
      }
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.95;
      const end = vh * 0.25;
      const raw = (start - rect.top) / Math.max(1, start - end + rect.height);
      updatePlane(Math.min(1, Math.max(0, raw)));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(computeProgress);
    };

    computeProgress();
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
    <div ref={containerRef} className="tp-flight">
      <svg viewBox="0 0 660 300" role="img" aria-label={label}>
        <defs>
          <clipPath id={clipId}>
            <circle r="25" />
          </clipPath>
        </defs>

        {/* Flight route dotted line from Korea to Dubai */}
        <path
          ref={routeRef}
          d="M40 250 C 170 40, 470 20, 620 168"
          className="tp-flight__route"
        />

        {/* Departure & Arrival Markers */}
        <circle cx="40" cy="250" r="7" className="tp-flight__dot" />
        <circle cx="620" cy="168" r="7" className="tp-flight__dot" />
        <text x="40" y="284" textAnchor="middle" className="tp-flight__label">
          Korea
        </text>
        <text x="620" y="202" textAnchor="middle" className="tp-flight__label">
          Dubai
        </text>

        {/* Flying Airplane Group */}
        <g ref={planeGroupRef} transform="translate(410 70)">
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

          {/* Passenger Puppy in Porthole */}
          {photo && (
            <g transform="translate(10 2)">
              <image
                href={photo}
                x="-25"
                y="-25"
                width="50"
                height="50"
                clipPath={`url(#${clipId})`}
                preserveAspectRatio="xMidYMid slice"
              />
              <circle r="25" className="tp-flight__porthole" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
