'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import PupBuddy from '@/components/PupBuddy';

const photos = [
  {
    src: "/media/dI8Jv0KRTiLJ/d2d7e5375b/27b888_7d940ce5701f48d98327e4a242b53ac4-mv2.jpg",
    caption: "Lulu 🧸 with her new mummy ❤️",
    tilt: "-2.2deg",
    tape: "#f6d79a",
    tapeClass: "tp-tape--center",
    delay: "330ms",
    bg: "#d8b898"
  },
  {
    src: "/media/TI-WtaFssfQt/c41fb2a387/27b888_15920f828b864dd1b44b98ec4e964c53-mv2.jpg",
    caption: "Adorable Maltipoo baby 🧸❤️",
    tilt: "1.6deg",
    tape: "#f9cdbf",
    tapeClass: "tp-tape--left",
    delay: "0ms",
    bg: "#d8b888"
  },
  {
    src: "/media/j6T9eswP2eS8/59c6879a1d/27b888_bc27df54dcce410196c6016475364ff3-mv2.jpg",
    caption: "My new teddy puppy 🥰🧸",
    tilt: "-0.9deg",
    tape: "#cfe5f6",
    tapeClass: "tp-tape--right",
    delay: "550ms",
    bg: "#c8b898"
  },
  {
    src: "/media/HJgL4rRnmReV/533701358f/27b888_082e47dfd8144423a96dc70d966fa5b2-mv2.jpg",
    caption: "Our new puppies 🧸🥰🤗",
    tilt: "2.4deg",
    tape: "#f6d79a",
    tapeClass: "tp-tape--tl",
    tapeClass2: "tp-tape--tr",
    delay: "110ms",
    bg: "#c8a888"
  },
  {
    src: "/media/uc5ANs5jm7r7/7160d8b7b1/27b888_f7f4966e59e94db591784d4ec546682f-mv2.jpg",
    caption: "New puppy 🧸😍",
    tilt: "-1.5deg",
    tape: "#e9dcc4",
    tapeClass: "tp-tape--center",
    delay: "660ms",
    bg: "#e8d8b8"
  },
  {
    src: "/media/pRJubyqHw8p7/d58c4c07ee/27b888_b073c5815f7c4f92ad9a57741a653663-mv2.jpg",
    caption: "Gang of 3 😍🧸",
    tilt: "0.8deg",
    tape: "#f6d79a",
    tapeClass: "tp-tape--right",
    delay: "220ms",
    bg: "#b89878"
  },
  {
    src: "/media/4wOJk9azop_-/65ecf66bf0/27b888_cfe895dbcc2d4bff85f890be9b496543-mv2.jpg",
    caption: "So happy 😍😍",
    tilt: "-2.6deg",
    tape: "#f9cdbf",
    tapeClass: "tp-tape--left",
    delay: "770ms",
    bg: "#583838"
  },
  {
    src: "/media/3h20rIasJCOa/10c307cb1c/27b888_a7e7ab6a931e4c79a798bab9927d396e-mv2.jpg",
    caption: "New pup 🤗💫",
    tilt: "1.2deg",
    tape: "#cfe5f6",
    tapeClass: "tp-tape--center",
    delay: "440ms",
    bg: "#182848"
  }
];

export default function PhotowallSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % photos.length);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section data-pup-scene="true" data-tone="dark" className="tp-scene tp-dusk" style={{"--sky-top":"#a65a30","--sky-bottom":"#4d2b19"}} aria-labelledby="dusk-title">
      <div className="tp-dusk__sky gutter">
        <div className="tp-dusk__head">
          <h2 id="dusk-title" className="font-plush text-huge">Happy families &amp; puppies</h2>
          <p className="text-lede mt-5 max-w-[50ch] text-[var(--ink-soft)]">
            We are truly honored to see our puppies become cherished members of loving families. These heartwarming moments have been shared by our valued clients who welcomed a Teddy Pup into their homes and hearts.
          </p>
        </div>
        <figure className="tp-dusk__note">
          <blockquote className="font-plush-text">
            “TeddyPups truly made our dream a reality. They supported us at every step of the import journey. Our Maltipoo arrived healthy, cheerful, and absolutely perfect. Having 24/7 support throughout the process gave us complete peace of mind.”
          </blockquote>
          <figcaption className="font-scrawl">Sarah M., Dubai, UAE</figcaption>
        </figure>
      </div>

      <div className="tp-photowall">
        <div className="tp-photowall__wall">
          <ul className="tp-photowall__prints" aria-label="Photos from TeddyPups families">
            {photos.map((photo, idx) => (
              <li key={idx} data-reveal="true" data-pup-look={idx === 1 || idx === 4 ? "" : undefined} style={{"--d": photo.delay}}>
                <button
                  type="button"
                  className="tp-photowall__print"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open photo ${idx + 1} of 64: ${photo.caption}`}
                >
                  <span className="tp-polaroid" style={{"--tilt": photo.tilt, "--tape": photo.tape, "--i": idx}}>
                    <span aria-hidden="true" className={`tp-tape ${photo.tapeClass}`}></span>
                    {photo.tapeClass2 && <span aria-hidden="true" className={`tp-tape ${photo.tapeClass2}`}></span>}
                    <span className="tp-polaroid__photo">
                      <Image
                        alt={photo.caption}
                        src={photo.src}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 18vw, (min-width: 640px) 28vw, 42vw"
                        style={{
                          objectFit: "cover",
                          backgroundColor: photo.bg,
                        }}
                      />
                    </span>
                    <span className="tp-polaroid__caption font-scrawl">{photo.caption}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="tp-facade__ground">
            <span aria-hidden="true" className="tp-facade__door"></span>
            <span aria-hidden="true" className="tp-lamp"><span className="tp-lamp__light"></span></span>
            <Link className="btn btn-primary tp-facade__cta" href="/happy-families">See every happy family</Link>
            <div data-pup-stop="true" data-pose="sit" data-facing="right" className="pup-stop tp-dusk__teddy">
              <PupBuddy pose="sit" facing="right" asStop={true} />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="tp-street__pavement"></div>
      </div>

      {/* Lightbox Modal via Portal */}
      {activePhoto && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 animate-in fade-in duration-200"
          style={{
            backgroundColor: "rgba(42, 23, 14, 0.85)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)"
          }}
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          data-lenis-prevent="true"
        >
          <div
            className="relative flex flex-col items-center max-w-sm sm:max-w-md w-full rounded-2xl p-4 sm:p-6 shadow-2xl border-[3px] border-[var(--color-cocoa)]"
            style={{
              backgroundColor: "#fffefb",
              transform: activePhoto.tilt,
              boxShadow: "0 25px 50px -12px rgba(42, 23, 14, 0.5), 0 0 0 1px rgba(42, 23, 14, 0.1)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Polaroid top tape decoration */}
            <span
              aria-hidden="true"
              className="absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-28 rounded-sm opacity-95 shadow-sm pointer-events-none"
              style={{
                backgroundColor: activePhoto.tape,
                transform: 'rotate(-1deg)'
              }}
            ></span>

            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute -top-3 -right-3 z-30 flex size-9 items-center justify-center rounded-full bg-[var(--color-cocoa)] text-[#fffdf8] font-bold shadow-lg hover:scale-110 transition-transform"
              aria-label="Close photo viewer"
            >
              ✕
            </button>

            {/* Photo frame */}
            <div
              className="relative w-full rounded-md border border-[#2a170e24] bg-[#e8dfd3] shadow-inner overflow-hidden"
              style={{ height: '320px' }}
            >
              <Image
                src={activePhoto.src}
                alt={activePhoto.caption}
                fill
                sizes="(min-width: 640px) 400px, 90vw"
                className="object-cover"
              />
            </div>

            {/* Polaroid Caption */}
            <div className="mt-4 text-center">
              <p className="font-scrawl text-xl sm:text-2xl text-[var(--color-cocoa)]">
                {activePhoto.caption}
              </p>
              <p className="text-xs text-[var(--color-toffee-ink)] mt-1 font-semibold">
                Photo {activeIndex + 1} of {photos.length} · TeddyPups U.A.E. family
              </p>
            </div>

            {/* Previous & Next controls */}
            <div className="mt-4 flex flex-col gap-2 w-full pt-3 border-t border-[var(--color-cocoa)]/15">
              <div className="flex items-center justify-between w-full">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
                  }}
                  className="btn btn-ghost !py-1.5 !px-5 text-sm font-semibold flex items-center gap-1 hover:bg-[#f6d79a]/40"
                  aria-label="Previous photo"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) => (prev + 1) % photos.length);
                  }}
                  className="btn btn-ghost !py-1.5 !px-5 text-sm font-semibold flex items-center gap-1 hover:bg-[#f6d79a]/40"
                  aria-label="Next photo"
                >
                  Next →
                </button>
              </div>
              <p className="font-scrawl text-xs text-center text-[var(--color-cocoa)]/70">
                Use ← / → arrow keys to browse · Esc to close
              </p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
