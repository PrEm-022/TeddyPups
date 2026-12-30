'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const HERO_PUPPIES = [
  {
    name: 'Max',
    breed: 'Maltipoo',
    slug: 'maltipoo-max-male',
    src: '/media/Z0ToauDx7Eve/5fffe4d022/b942a5_4b8cfb8204d24eadaf524332aba1dc15-mv2.webp',
    pos: '53.8% 44.3%',
    bg: '#785838'
  },
  {
    name: 'Korean Teacup Maltipoo',
    breed: 'Korean Teacup Maltipoo',
    slug: 'korean-teacup-maltipoo-female',
    src: '/media/gAaGwoGej2g6/5523e884dd/b942a5_50f0ae67c9ff437d911597d52a9e63b3-mv2.jpg',
    pos: '52.5% 42.6%',
    bg: '#e8e8e8'
  },
  {
    name: 'Korean Teacup Poodle',
    breed: 'Korean Teacup Poodle',
    slug: 'korean-teacup-poodle-female',
    src: '/media/xeMJCapr5vcU/e618c653b2/b942a5_14376a216177484dbbb27995d0f6aeb7-mv2.jpg',
    pos: '54.5% 45.7%',
    bg: '#f8d8b8'
  },
  {
    name: 'Maltipoo & Cavapoo',
    breed: 'Maltipoo & Cavapoo',
    slug: 'maltipoo-cavapoo-male',
    src: '/media/YQhey4j7uWvZ/3ea10db6c1/b942a5_7ce7e7bd18424b6c8fb16dd30113ade2-mv2.jpg',
    pos: '44.7% 29.5%',
    bg: '#b8a8a8'
  },
  {
    name: 'Toy Poodle',
    breed: 'Toy Poodle',
    slug: 'toy-poodle-male-female',
    src: '/media/vMu0BPvkAZ-j/c65e53967d/b942a5_0b2c0c0d178c4005acbe28725a5ea573-mv2.jpg',
    pos: '65.4% 44.7%',
    bg: '#c8c8c8'
  },
  {
    name: 'Maltipoo',
    breed: 'Maltipoo',
    slug: 'maltipoo-female-2',
    src: '/media/3WJNmn6VVgVu/732f779474/b942a5_2b5dcece361b4589890ae920c66a1b70-mv2.jpg',
    pos: '64.6% 42.3%',
    bg: '#080808'
  }
];

const SEATS = [
  { x: '9%', w: '8.6rem', peek: '0.62', tilt: '-5deg' },
  { x: '22.5%', w: '10.4rem', peek: '0.8', tilt: '3deg' },
  { x: '35%', w: '9.2rem', peek: '0.7', tilt: '-2deg' },
  { x: '65%', w: '9.4rem', peek: '0.74', tilt: '3deg' },
  { x: '77.5%', w: '10.6rem', peek: '0.82', tilt: '-3deg' },
  { x: '91%', w: '8.4rem', peek: '0.6', tilt: '4deg' }
];

export default function HeroSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pupStates, setPupStates] = useState({});
  const [poppedTag, setPoppedTag] = useState(null);
  const stageRef = useRef(null);
  const hoveredRef = useRef(null);

  useEffect(() => {
    hoveredRef.current = hoveredIndex;
  }, [hoveredIndex]);

  // Staggered pop/duck playful idle animation (runs once; cleans up all nested timers)
  useEffect(() => {
    const timers = new Set();
    const intervalTimes = [2400, 3100, 2200, 2800, 3400];
    let intervalIdx = 0;

    const later = (fn, ms) => {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    };

    const scheduleNext = () => {
      later(() => {
        if (document.hidden) return scheduleNext();
        const available = [0, 1, 2, 3, 4, 5].filter((idx) => idx !== hoveredRef.current);
        if (!available.length) return scheduleNext();
        const target = available[Math.floor(Math.random() * available.length)];

        setPupStates((prev) => ({ ...prev, [target]: 'duck' }));
        later(() => {
          setPupStates((prev) => ({ ...prev, [target]: 'pop' }));
          setPoppedTag(target);
          later(() => {
            setPoppedTag((prev) => (prev === target ? null : prev));
          }, 1800);
          later(() => {
            setPupStates((prev) => ({ ...prev, [target]: undefined }));
          }, 700);
        }, 360);

        scheduleNext();
      }, intervalTimes[intervalIdx++ % intervalTimes.length]);
    };

    scheduleNext();
    return () => {
      timers.forEach(clearTimeout);
      timers.clear();
    };
  }, []);

  return (
    <section
      data-pup-scene="true"
      data-tone="light"
      className="tp-scene tp-hero"
      style={{
        '--sky-top': '#fffdf8',
        '--sky-bottom': '#fff1d8',
        '--quilt': '#fff1d8'
      }}
      aria-labelledby="hero-title"
    >
      <span aria-hidden="true" className="tp-hero__sun"></span>

      <div className="tp-hero__copy gutter">
        <p className="tp-hero__note font-scrawl">
          every puppy is family
          <svg
            viewBox="0 0 220 24"
            preserveAspectRatio="none"
            className="absolute -bottom-2 left-0 h-3 w-full text-toffee"
            aria-hidden="true"
          >
            <path
              d="M4 14c18-10 30 8 48-1s28-9 46 0 30 8 48-1 30-9 48 0 18 2 22 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </p>

        <h1 id="hero-title" className="tp-hero__title font-plush">
          <span className="tp-hero__line">Premium teacup</span>
          <span className="tp-hero__line tp-hero__line--2">puppies in Dubai</span>
        </h1>

        <p className="tp-hero__lede">
          Meet your new best friend in our Dubai showroom, or order a rare miniature breed from trusted breeders worldwide.
        </p>

        <div className="tp-hero__actions">
          <Link className="btn btn-primary" href="/puppies">
            View available puppies
          </Link>
          <a
            href="https://wa.me/9587023159?text=Hi%20TeddyPups!%20I'd%20love%20to%20know%20more%20about%20your%20puppies."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>

      <div ref={stageRef} className="tp-hero__stage">
        {/* Puppy photo lineup */}
        <ul className="tp-lineup" aria-label="Some of the puppies in our showroom">
          {HERO_PUPPIES.map((pup, i) => {
            const seat = SEATS[i];
            const state = pupStates[i];
            return (
              <li
                key={pup.slug}
                className="tp-lineup__seat"
                style={{
                  '--x': seat.x,
                  '--w': seat.w,
                  '--peek': seat.peek,
                  '--tilt': seat.tilt,
                  '--i': String(i)
                }}
              >
                <Link
                  className="tp-lineup__pup"
                  data-pup-friend="true"
                  data-state={state}
                  aria-label={`Meet ${pup.name}, ${pup.breed}`}
                  href={`/puppies/${pup.slug}`}
                  onPointerEnter={() => setHoveredIndex(i)}
                  onPointerLeave={() => setHoveredIndex(prev => (prev === i ? null : prev))}
                  onFocus={() => setHoveredIndex(i)}
                  onBlur={() => setHoveredIndex(prev => (prev === i ? null : prev))}
                >
                  <span className="tp-lineup__photo">
                    <Image
                      alt={`${pup.name}, ${pup.breed} puppy`}
                      src={pup.src}
                      fill
                      sizes="(min-width: 1024px) 11rem, 34vw"
                      preload={i === 4}
                      style={{
                        objectFit: 'cover',
                        objectPosition: pup.pos,
                        backgroundColor: pup.bg,
                      }}
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Floating name tags */}
        <ul aria-hidden="true" className="tp-lineup tp-lineup--tags">
          {HERO_PUPPIES.map((pup, i) => {
            const seat = SEATS[i];
            const isTagVisible = hoveredIndex === i || poppedTag === i;
            return (
              <li
                key={pup.slug}
                className="tp-lineup__seat"
                style={{
                  '--x': seat.x,
                  '--w': seat.w,
                  '--peek': seat.peek,
                  '--tilt': seat.tilt,
                  '--i': String(i)
                }}
              >
                <span className="tp-lineup__ghost" data-state={pupStates[i]} data-tag={isTagVisible ? 'show' : undefined}>
                  <span className="tp-lineup__name font-scrawl">{pup.name}</span>
                </span>
              </li>
            );
          })}
        </ul>

        {/* Static backup stop buddy */}
        <div
          data-pup-stop="true"
          data-pose="peek"
          data-facing="right"
          data-act="peekaboo"
          data-behind="true"
          data-lane="true"
          className="pup-stop tp-hero__teddy"
        >
          <div className="pup-buddy" data-facing="right">
            <img
              src="/brand/pup-peek.svg"
              alt="Teddy peeking over quilt"
              width={300}
              height={240}
              loading="lazy"
              decoding="async"
            />
            <span aria-hidden="true" className="pup-bubble" data-show="false"></span>
          </div>
        </div>

        {/* Scalloped quilt border */}
        <div aria-hidden="true" className="tp-quilt">
          <svg className="tp-quilt__edge" width="100%" height="40" preserveAspectRatio="none">
            <defs>
              <pattern id="tp-scallop" width="76" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40V27A38 25 0 0 1 76 27V40Z" style={{ fill: 'var(--quilt)' }} />
                <path d="M0 27A38 25 0 0 1 76 27" fill="none" stroke="#2a170e" strokeWidth="3" />
                <path d="M11 33A27 19 0 0 1 65 33" fill="none" stroke="#2a170e" strokeWidth="1.6" strokeDasharray="3.5 5.5" strokeLinecap="round" opacity=".42" />
              </pattern>
            </defs>
            <rect width="100%" height="40" fill="url(#tp-scallop)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
