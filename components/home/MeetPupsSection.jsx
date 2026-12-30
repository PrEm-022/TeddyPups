'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const DOOR_COLORS = ['#a24a1a', '#5a3a28', '#d4893f', '#b8644a', '#7a4a2e'];
const PAW_PATH = "M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z";

export default function MeetPupsSection({ puppies = [] }) {
  const pinRangeRef = useRef(null);
  const trackRef = useRef(null);
  const hallRef = useRef(null);
  const doorOffsetsRef = useRef([]);
  const doorStatesRef = useRef([]);
  const viewportWidthRef = useRef(0);
  const maxScrollRef = useRef(0);
  const lastDoorWRef = useRef('');
  const [isPinned, setIsPinned] = useState(false);
  const [maxScroll, setMaxScroll] = useState(0);

  useEffect(() => {
    let measureRaf = 0;

    const cacheDoorMetrics = () => {
      const track = trackRef.current;
      viewportWidthRef.current = window.innerWidth;
      if (!track) {
        doorOffsetsRef.current = [];
        doorStatesRef.current = [];
        maxScrollRef.current = 0;
        setMaxScroll(0);
        return;
      }
      const doors = track.children;
      const offsets = new Array(doors.length);
      const states = new Array(doors.length);
      // Batch all DOM reads together before any writes
      const scrollW = track.scrollWidth;
      for (let i = 0; i < doors.length; i++) {
        offsets[i] = doors[i].offsetLeft;
        states[i] = doors[i].dataset.open === 'true';
      }
      doorOffsetsRef.current = offsets;
      doorStatesRef.current = states;
      const nextMax = Math.max(0, scrollW - viewportWidthRef.current);
      maxScrollRef.current = nextMax;
      setMaxScroll(nextMax);
    };

    const checkPinned = () => {
      const desktop = window.matchMedia('(min-width: 1024px)').matches;
      setIsPinned(desktop);
      const track = trackRef.current;
      const hall = hallRef.current;
      if (hall && track && desktop) {
        // Batch reads before style write
        const head = hall.parentElement?.querySelector('.tp-meet__head');
        const headH = head ? head.offsetTop + head.offsetHeight : 0;
        const floorH = hall.querySelector('.tp-meet__floor')?.offsetHeight ?? 0;
        const plates = track.querySelectorAll('.tp-door__plate');
        let plateH = 64;
        for (let i = 0; i < plates.length; i++) {
          const h = plates[i].offsetHeight;
          if (h > plateH) plateH = h;
        }
        const parentH = hall.parentElement.clientHeight;
        const doorW = Math.max(
          128,
          Math.min(256, 0.15 * window.innerWidth, (parentH - headH - floorH - plateH - 40) / 1.3)
        );
        const doorWStr = `${doorW.toFixed(0)}px`;
        if (lastDoorWRef.current !== doorWStr) {
          lastDoorWRef.current = doorWStr;
          hall.style.setProperty('--door-w', doorWStr);
        }
      } else if (lastDoorWRef.current !== '') {
        lastDoorWRef.current = '';
        hall?.style.removeProperty('--door-w');
      }

      cancelAnimationFrame(measureRaf);
      measureRaf = requestAnimationFrame(cacheDoorMetrics);
    };

    checkPinned();
    const ro = new ResizeObserver(checkPinned);
    // Observe parent container only (not trackRef, whose size depends on --door-w)
    if (hallRef.current?.parentElement) ro.observe(hallRef.current.parentElement);
    window.addEventListener('resize', checkPinned, { passive: true });
    return () => {
      cancelAnimationFrame(measureRaf);
      ro.disconnect();
      window.removeEventListener('resize', checkPinned);
    };
  }, []);

  // Native damped horizontal scroll controller (replaces framer-motion useScroll/useSpring/useTransform on /)
  useEffect(() => {
    if (!isPinned) {
      if (trackRef.current) trackRef.current.style.transform = '';
      if (hallRef.current) hallRef.current.style.removeProperty('--floor-x');
      return;
    }

    const pinEl = pinRangeRef.current;
    const track = trackRef.current;
    const hall = hallRef.current;
    if (!pinEl || !track) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let currentX = 0;
    let targetX = 0;
    let rafId = 0;

    const applyX = (x) => {
      track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      if (hall) {
        hall.style.setProperty('--floor-x', `${x.toFixed(1)}px`);
      }
      const offsets = doorOffsetsRef.current;
      const states = doorStatesRef.current;
      if (offsets.length) {
        const threshold = 0.36 * viewportWidthRef.current;
        const doors = track.children;
        const len = Math.min(doors.length, offsets.length);
        for (let i = 0; i < len; i++) {
          const open = offsets[i] + x < threshold;
          if (states[i] !== open) {
            states[i] = open;
            const door = doors[i];
            door.dataset.open = String(open);
            if (open) {
              window.dispatchEvent(new CustomEvent('pup:cue', { detail: { look: door, secs: 0.9 } }));
            }
          }
        }
      }
    };

    const tick = () => {
      rafId = 0;
      const diff = targetX - currentX;
      if (motionQuery.matches || Math.abs(diff) < 0.25) {
        currentX = targetX;
        applyX(currentX);
        return;
      }
      currentX += diff * 0.22;
      applyX(currentX);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const rect = pinEl.getBoundingClientRect();
      const range = Math.max(1, pinEl.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / range));
      targetX = -progress * maxScrollRef.current;
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isPinned, maxScroll]);

  const displayPuppies = puppies.slice(0, 15);

  return (
    <section
      data-pup-scene="true"
      data-tone="light"
      data-pinned={isPinned ? "true" : undefined}
      className="tp-scene tp-meet"
      style={{ "--sky-top": "#fff1d8", "--sky-bottom": "#fbe3b4" }}
      aria-labelledby="meet-title"
    >
      <div
        ref={pinRangeRef}
        data-pin-range="true"
        style={{
          height: isPinned ? `calc(100vh + ${Math.round(0.8 * maxScroll)}px)` : undefined,
          "--pinned": isPinned ? 1 : 0
        }}
      >
        <div className="tp-meet__stage">
          <header className="tp-meet__head gutter">
            <div>
              <h2 id="meet-title" className="font-plush text-huge">Meet the pups</h2>
              <p className="text-lede mt-3 max-w-[44ch] text-[var(--ink-soft)]">
                Real puppies, real photos, looking for their families right now.
              </p>
            </div>
            <Link className="btn btn-primary shrink-0" href="/puppies">
              See all available puppies
            </Link>
          </header>

          <div ref={hallRef} className="tp-meet__hall">
            <ol
              ref={trackRef}
              className="tp-meet__track"
              data-treadmill="true"
              aria-label="Puppies looking for a family"
            >
              {displayPuppies.map((pup, idx) => {
                const doorColor = DOOR_COLORS[idx % DOOR_COLORS.length];
                const metaText = `${pup.genderLabel?.toLowerCase() || 'boy'}, ${pup.age}${pup.hasVideo ? ', with video' : ''}`;
                return (
                  <li key={pup.id || pup.slug} className="tp-door" data-open={isPinned ? "false" : "true"}>
                    <Link
                      className="tp-door__link"
                      style={{ "--door": doorColor }}
                      href={`/puppies/${pup.slug}`}
                    >
                      <span className="tp-door__plate">
                        <span className="font-plush tp-door__name">{pup.displayName || pup.name}</span>
                        <span className="tp-door__meta">{metaText}</span>
                      </span>
                      <span className="tp-door__frame">
                        <span className="tp-door__room">
                          <Image
                            alt={pup.cover?.alt || `${pup.name} puppy`}
                            src={pup.cover?.url || "/media/Z0ToauDx7Eve/5fffe4d022/b942a5_4b8cfb8204d24eadaf524332aba1dc15-mv2.webp"}
                            fill
                            loading="lazy"
                            sizes="(min-width: 1024px) 15rem, 44vw"
                            style={{
                              objectFit: "cover",
                              objectPosition: `${(pup.cover?.focalX ?? 0.5) * 100}% ${(pup.cover?.focalY ?? 0.5) * 100}%`,
                              backgroundColor: pup.cover?.color || "#785838",
                            }}
                          />
                        </span>
                        <span aria-hidden="true" className="tp-door__way">
                          <span className="tp-door__leaf">
                            <svg viewBox="0 0 64 64" className="tp-door__peephole" aria-hidden="true" fill="currentColor">
                              <path d={PAW_PATH} />
                            </svg>
                            <span className="tp-door__knob"></span>
                          </span>
                        </span>
                        <span className="tp-door__tag font-scrawl">Available</span>
                      </span>
                    </Link>
                  </li>
                );
              })}

              <li className="tp-door tp-door--all" data-open="true">
                <Link href="/puppies" className="tp-door__link">
                  <span className="tp-door__frame tp-door__frame--all">
                    <span className="font-plush tp-door__all">Meet them all</span>
                  </span>
                </Link>
              </li>
            </ol>

            <div aria-hidden="true" className="tp-meet__floor"></div>

            <div
              data-pup-stop="true"
              data-pose={isPinned ? "walk" : "sit"}
              data-facing="right"
              data-act={isPinned ? "treadmill" : undefined}
              className="pup-stop tp-meet__teddy"
            >
              <div className="pup-buddy" data-facing="right">
                <img
                  src="/brand/pup-sit.svg"
                  alt=""
                  width={300}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
