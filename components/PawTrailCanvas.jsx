'use client';

import { useEffect, useRef } from 'react';

// Paw SVG Path from reference design
const PAW_D =
  'M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5z' +
  'M19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71Z' +
  'M29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64Z' +
  'M45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56Z' +
  'M54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z';

export default function PawTrailCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Only run on devices with mouse/hover pointer and when not reduced motion
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!pointerQuery.matches || motionQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let path = null;
    try {
      path = new Path2D(PAW_D);
    } catch {
      return;
    }

    const prints = [];
    const PRINT_RADIUS = 22;
    let dpr = 1;
    let animId = 0;
    let isRunning = false;
    let lastX = NaN;
    let lastY = NaN;
    let distanceTraveled = 0;
    let side = 1;
    // Dirty bounding box in canvas CSS px to avoid full-viewport clearRect every frame
    let prevDirty = null;

    const resize = () => {
      // Soft small paw silhouettes don't need 2x retina pixel fill (4x cheaper on HiDPI displays)
      dpr = 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      prevDirty = null;
    };
    resize();

    const clearPrevious = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (prevDirty) {
        ctx.clearRect(prevDirty.x, prevDirty.y, prevDirty.w, prevDirty.h);
        prevDirty = null;
      }
    };

    const render = (now) => {
      if (document.hidden || motionQuery.matches) {
        prints.length = 0;
        clearPrevious();
        isRunning = false;
        animId = 0;
        return;
      }

      clearPrevious();

      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;

      for (let i = prints.length - 1; i >= 0; i--) {
        const p = prints[i];
        const age = now - p.born;
        if (age > 1000) {
          prints.splice(i, 1);
          continue;
        }

        if (p.x - PRINT_RADIUS < minX) minX = p.x - PRINT_RADIUS;
        if (p.y - PRINT_RADIUS < minY) minY = p.y - PRINT_RADIUS;
        if (p.x + PRINT_RADIUS > maxX) maxX = p.x + PRINT_RADIUS;
        if (p.y + PRINT_RADIUS > maxY) maxY = p.y + PRINT_RADIUS;

        // Fade out during last 400ms
        const progress = age < 600 ? 1 : 1 - (age - 600) / 400;
        const alpha = 0.45 * progress * progress;

        ctx.globalAlpha = alpha;
        ctx.setTransform(0.28 * dpr, 0, 0, 0.28 * dpr, p.x * dpr, p.y * dpr);
        ctx.rotate(p.angle);
        ctx.translate(-32, -34);
        ctx.fillStyle = '#c2622b';
        ctx.fill(path);
      }

      if (prints.length > 0) {
        const x = Math.max(0, Math.floor(minX * dpr));
        const y = Math.max(0, Math.floor(minY * dpr));
        prevDirty = {
          x,
          y,
          w: Math.min(canvas.width - x, Math.ceil((maxX - minX) * dpr) + 4),
          h: Math.min(canvas.height - y, Math.ceil((maxY - minY) * dpr) + 4),
        };
        animId = requestAnimationFrame(render);
      } else {
        isRunning = false;
        animId = 0;
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (document.hidden || motionQuery.matches) return;

      if (Number.isNaN(lastX)) {
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dist = Math.hypot(dx, dy);
      distanceTraveled += dist;

      if (distanceTraveled >= 46) {
        distanceTraveled = 0;
        const angle = Math.atan2(dy, dx) + Math.PI / 2;
        side = -side;
        const offset = 7 * side;

        prints.push({
          x: e.clientX + Math.cos(angle) * offset + 12,
          y: e.clientY + Math.sin(angle) * offset + 14,
          angle,
          born: performance.now(),
        });

        if (prints.length > 16) prints.shift();

        if (!isRunning) {
          isRunning = true;
          animId = requestAnimationFrame(render);
        }
      }

      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handleVisibility = () => {
      if (document.hidden && isRunning) {
        cancelAnimationFrame(animId);
        animId = 0;
        isRunning = false;
        prints.length = 0;
        clearPrevious();
      }
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        cancelAnimationFrame(animId);
        animId = 0;
        isRunning = false;
        prints.length = 0;
        clearPrevious();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
      cancelAnimationFrame(animId);
      clearPrevious();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] size-full"
    />
  );
}
