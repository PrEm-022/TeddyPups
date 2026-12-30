'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';

const TILTS = [-2.2, 1.6, -0.9, 2.4, -1.5, 0.8, -2.6, 1.2];
const TAPE_POSITIONS = ['center', 'left', 'right', 'corners', 'center', 'right', 'left', 'center'];
const TAPE_COLORS = ['#f6d79a', '#f9cdbf', '#cfe5f6', '#f6d79a', '#e9dcc4'];

export default function MemoryWall({ photos = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const touchStartXRef = useRef(null);

  const total = photos.length;
  const navigate = useCallback(
    (direction) => {
      setActiveIndex((curr) => {
        if (curr === null) return 0;
        return (curr + direction + total) % total;
      });
    },
    [total]
  );

  const openViewer = (index) => {
    setActiveIndex(index);
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeViewer = () => {
    if (dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close();
    }
    setActiveIndex(null);
  };

  // Keyboard navigation
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        navigate(1);
      } else if (e.key === 'ArrowLeft') {
        navigate(-1);
      } else if (e.key === 'Escape') {
        closeViewer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, navigate]);

  // Touch swipe support for mobile
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        navigate(1); // Swipe left -> next
      } else {
        navigate(-1); // Swipe right -> prev
      }
    }
    touchStartXRef.current = null;
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <ul className="tp-wall" aria-label="Photos from TeddyPups families">
        {photos.map((photo, i) => {
          const tilt = TILTS[i % TILTS.length];
          const tapePos = TAPE_POSITIONS[i % TAPE_POSITIONS.length];
          const tapeColor = TAPE_COLORS[i % TAPE_COLORS.length];
          const delay = `${(i % 4) * 60}ms`;

          return (
            <li
              key={photo.id || i}
              className="tp-wall__item"
              data-reveal="true"
              style={{ '--d': delay }}
            >
              <button
                type="button"
                className="tp-wall__print"
                onClick={() => openViewer(i)}
                aria-label={`Open photo ${i + 1} of ${total}${photo.caption ? `: ${photo.caption}` : ''}`}
              >
                <span
                  className="tp-polaroid"
                  style={{
                    '--tilt': `${tilt}deg`,
                    '--tape': tapeColor,
                    '--i': i,
                  }}
                >
                  {tapePos === 'corners' ? (
                    <>
                      <span aria-hidden="true" className="tp-tape tp-tape--tl" />
                      <span aria-hidden="true" className="tp-tape tp-tape--tr" />
                    </>
                  ) : (
                    <span aria-hidden="true" className={`tp-tape tp-tape--${tapePos}`} />
                  )}

                  <span className="tp-polaroid__photo">
                    <Image
                      src={photo.url}
                      alt={photo.alt || 'A happy TeddyPups family with their new puppy'}
                      width={photo.width || 960}
                      height={photo.height || 1280}
                      sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 45vw"
                      preload={i === 0}
                      style={{
                        backgroundColor: photo.color || '#e8c8a8',
                      }}
                    />
                  </span>

                  <span className="tp-polaroid__caption font-scrawl">
                    {photo.caption || ''}
                  </span>
                </span>

                <svg viewBox="0 0 64 64" className="tp-wall__paw" aria-hidden="true" fill="currentColor">
                  <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Lightbox Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-cocoa/95 p-0 text-milk backdrop:bg-cocoa/70 fixed inset-0 z-[120]"
        onClose={() => setActiveIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeViewer();
          }
        }}
        data-lenis-prevent="true"
      >
        {activePhoto && (
          <div
            className="flex h-full flex-col"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <p className="font-scrawl text-lg">
                {activeIndex + 1} / {total}
                {activePhoto.caption ? ` — ${activePhoto.caption}` : ''}
              </p>
              <button
                type="button"
                onClick={closeViewer}
                className="h-11 rounded-full bg-milk px-5 font-semibold text-cocoa transition hover:bg-honey"
              >
                Close
              </button>
            </div>

            {/* Photo view */}
            <div className="relative flex-1 overflow-hidden flex items-center justify-center p-4">
              <div className="relative h-full w-full max-w-4xl max-h-[75vh] flex items-center justify-center">
                <Image
                  src={activePhoto.url}
                  alt={activePhoto.alt || 'TeddyPups puppy with family'}
                  fill
                  sizes="100vw"
                  quality={85}
                  className="object-contain"
                />
              </div>
            </div>

            {/* Footer controls */}
            <div className="flex justify-center gap-3 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="h-12 rounded-full border-2 border-milk px-6 font-semibold transition hover:bg-milk/10"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => navigate(1)}
                className="h-12 rounded-full bg-honey px-6 font-semibold text-cocoa transition hover:scale-105"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
