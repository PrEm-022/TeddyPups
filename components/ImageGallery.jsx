'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function ImageGallery({ media = [], puppyName, name }) {
  const pName = puppyName || name || 'Puppy';
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const dialogRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = media.length;
  const current = media[activeIndex] || media[0];

  const goTo = useCallback(
    (index) => {
      setDirection(index > activeIndex ? 1 : -1);
      setActiveIndex(((index % total) + total) % total);
    },
    [activeIndex, total]
  );

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') goTo(activeIndex + 1);
      if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModalOpen, activeIndex, goTo]);

  if (!current) return null;

  const isVideo = current.kind === 'video';
  const labelFor = (idx) =>
    `${pName}, ${media[idx]?.kind === 'video' ? 'video' : 'photo'} ${idx + 1} of ${total}`;

  return (
    <div>
      {/* Book-Bound Main Image / Video Frame */}
      <div className="tp-storypage relative aspect-[4/5] md:aspect-[5/6]">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.button
            key={current.id || current.url}
            type="button"
            custom={direction}
            className="absolute inset-0 block size-full cursor-zoom-in"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : {
                    clipPath: direction > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
                    rotateY: -14 * direction,
                    transformPerspective: 1400,
                  }
            }
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', rotateY: 0, opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.4, scale: 0.97 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: direction > 0 ? '0% 50%' : '100% 50%' }}
            onClick={() => {
              dialogRef.current?.showModal();
              setIsModalOpen(true);
            }}
            aria-label={`Open ${labelFor(activeIndex)} full screen`}
          >
            {isVideo ? (
              <div className="relative size-full">
                <video
                  src={current.url}
                  poster={current.poster?.url}
                  className="size-full object-cover"
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={current.alt || `${pName} video`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid place-items-center bg-cocoa/15"
                >
                  <span className="grid size-16 place-items-center rounded-full border-[3px] border-cocoa bg-milk/95 text-2xl text-cocoa shadow-md">
                    ▶
                  </span>
                </span>
              </div>
            ) : (
              <Image
                src={current.url}
                alt={current.alt || puppyName}
                fill
                preload={activeIndex === 0}
                sizes="(min-width: 1024px) 55vw, 92vw"
                className="object-cover"
                style={{
                  objectPosition: `${((current.focalX ?? 0.5) * 100).toFixed(1)}% ${((current.focalY ?? 0.5) * 100).toFixed(1)}%`,
                  backgroundColor: current.color || '#e8e8e8',
                }}
              />
            )}
          </motion.button>
        </AnimatePresence>

        {/* Previous / Next Controls */}
        {total > 1 && (
          <div className="absolute inset-x-4 bottom-4 flex justify-between pointer-events-none z-10">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goTo(activeIndex - 1);
              }}
              className="grid size-12 place-items-center rounded-full border-2 border-cocoa bg-milk/95 text-xl font-bold shadow-md hover:bg-honey/20 transition pointer-events-auto text-cocoa"
              aria-label="Previous photo"
            >
              ‹
            </button>
            <span className="self-center rounded-full bg-cocoa/80 px-3 py-1 text-sm font-semibold text-milk backdrop-blur-sm pointer-events-auto">
              {activeIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goTo(activeIndex + 1);
              }}
              className="grid size-12 place-items-center rounded-full border-2 border-cocoa bg-milk/95 text-xl font-bold shadow-md hover:bg-honey/20 transition pointer-events-auto text-cocoa"
              aria-label="Next photo"
            >
              ›
            </button>
          </div>
        )}
      </div>

      {/* Thumbnails Row */}
      {total > 1 && (
        <ul
          className="mt-3 flex gap-3 overflow-x-auto px-1 pb-2 pt-2 [scrollbar-width:thin]"
          aria-label={`All photos of ${puppyName}`}
        >
          {media.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const thumbUrl = item.kind === 'video' ? item.poster?.url || item.url : item.url;
            return (
              <li key={item.id || idx} className="shrink-0">
                <button
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={labelFor(idx)}
                  aria-current={isSelected}
                  className={`relative block h-24 w-20 overflow-hidden rounded-[0.9rem] border-[3px] transition-transform duration-300 md:h-28 md:w-24 ${
                    isSelected
                      ? '-rotate-3 -translate-y-1 border-toffee-deep shadow-md'
                      : 'border-cocoa/30 hover:-rotate-2 hover:border-cocoa'
                  }`}
                >
                  <Image
                    src={thumbUrl}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                    style={{
                      objectPosition: `${((item.focalX ?? 0.5) * 100).toFixed(1)}% ${((item.focalY ?? 0.5) * 100).toFixed(1)}%`,
                      backgroundColor: item.color || '#e8e8e8',
                    }}
                  />
                  {item.kind === 'video' && (
                    <span className="absolute inset-0 grid place-items-center bg-cocoa/30 text-lg text-milk font-bold">
                      ▶
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Full-Screen Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-label={`${puppyName} photos`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-cocoa/95 p-0 text-milk backdrop:bg-cocoa/70"
        data-lenis-prevent="true"
        onClose={() => setIsModalOpen(false)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
      >
        {isModalOpen && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <p className="font-scrawl text-lg">{labelFor(activeIndex)}</p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="h-11 rounded-full bg-milk px-5 font-semibold text-cocoa hover:bg-honey/30 transition"
              >
                Close
              </button>
            </div>
            <div className="relative flex-1 touch-pan-y flex items-center justify-center p-4">
              {isVideo ? (
                <video
                  src={current.url}
                  poster={current.poster?.url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[85vh] max-w-full rounded-2xl object-contain"
                />
              ) : (
                <div className="relative h-[85vh] w-full max-w-4xl">
                  <Image
                    src={current.url}
                    alt={current.alt || puppyName}
                    fill
                    className="rounded-2xl object-contain"
                    sizes="100vw"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
