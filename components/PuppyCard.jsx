'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function PuppyCard({ puppy, index = 0 }) {
  const hasVideo = puppy.media && puppy.media.some(m => m.kind === 'video');
  const tilts = ['-0.8deg', '0.6deg', '-0.4deg', '1.1deg', '-1.2deg', '0.5deg'];
  const washes = ['#f2be6b', '#fbe3b4', '#bfddf5', '#f9cdbf', '#f7d18d', '#e4a352'];
  
  const tilt = tilts[index % tilts.length];
  const wash = washes[index % washes.length];
  const delay = `${(index % 6) * 50}ms`;

  const imageUrl = puppy.cover?.url || puppy.media?.[0]?.url || '/brand/logo.png';

  return (
    <li>
      <Link
        href={`/puppies/${puppy.slug}`}
        className="tp-sketch"
        data-reveal="true"
        style={{ '--tilt': tilt, '--d': delay, '--wash': wash }}
        aria-label={`${puppy.name}, ${puppy.breed}, ${puppy.genderLabel || puppy.gender}, ${puppy.age}, ${puppy.status}`}
      >
        <span className="tp-sketch__frame">
          {/* Organic watercolor wash SVG background */}
          <svg aria-hidden="true" viewBox="0 0 100 100" className="tp-sketch__wash" style={{ translate: '-4% 4.9%' }}>
            <path
              d="M96.73 50.00C96.38 52.37 95.89 54.67 95.32 56.94C94.75 59.21 94.09 61.43 93.30 63.61C92.50 65.78 91.61 67.93 90.55 69.98C89.49 72.04 88.29 74.06 86.92 75.94C85.55 77.83 84.00 79.63 82.33 81.27C80.66 82.92 78.82 84.44 76.90 85.81C74.98 87.18 72.93 88.41 70.82 89.52C68.71 90.62 66.51 91.60 64.26 92.44C62.01 93.29 59.68 94.03 57.30 94.59C54.92 95.15 52.47 95.59 50.00 95.80Z"
              fill={wash}
              opacity="0.85"
            />
          </svg>

          {/* Puppy Photo */}
          <span className="tp-sketch__photo">
            <Image
              src={imageUrl}
              alt={puppy.name}
              fill
              sizes="(min-width: 1536px) 17rem, (min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
              className="object-cover"
              style={{ objectPosition: 'center 40%' }}
            />
          </span>

          {/* Hand-drawn ink contour */}
          <svg aria-hidden="true" viewBox="0 0 100 100" className="tp-sketch__ink">
            <path
              d="M99.83 50.00C99.55 52.49 99.05 54.95 98.42 57.34C97.79 59.73 96.99 62.07 96.05 64.32C95.11 66.58 94.02 68.78 92.77 70.86C91.52 72.94 90.10 74.95 88.55 76.81C87.00 78.67 85.27 80.42 83.45 82.02C81.63 83.61 79.66 85.07 77.63 86.40C75.60 87.73 73.47 88.91 71.29 89.99C69.11 91.07 66.86 92.02 64.55 92.86C62.24 93.70 59.88 94.45 57.45 95.03C55.03 95.61 52.52 96.09 50.00 96.33C47.48 96.57 44.87 96.67 42.31 96.48C39.75 96.29 37.14 95.88 34.65 95.21C32.17 94.54 29.70 93.59 27.40 92.45C25.11 91.31 22.91 89.90 20.87 88.38C18.83 86.86 16.94 85.12 15.18 83.33C13.42 81.53 11.80 79.60 10.30 77.61C8.79 75.62 7.40 73.54 6.15 71.38C4.90 69.23 3.75 66.99 2.80 64.68C1.86 62.37 1.04 59.95 0.50 57.50C-0.04 55.06 -0.39 52.51 -0.44 50.00C-0.48 47.49 -0.26 44.92 0.23 42.45C0.71 39.99 1.50 37.53 2.48 35.22C3.45 32.91 4.70 30.67 6.07 28.58C7.44 26.48 9.02 24.50 10.68 22.65C12.34 20.80 14.14 19.08 16.03 17.48C17.91 15.89 19.91 14.41 21.98 13.09C24.06 11.77 26.24 10.57 28.48 9.57C30.72 8.56 33.06 7.71 35.42 7.06C37.79 6.41 40.23 5.95 42.66 5.64C45.09 5.34 47.56 5.24 50.00 5.25C52.44 5.26 54.89 5.44 57.33 5.71C59.77 5.98 62.20 6.36 64.64 6.87C67.08 7.38 69.53 7.98 71.95 8.76C74.37 9.55 76.83 10.44 79.16 11.58C81.50 12.72 83.84 14.03 85.95 15.59C88.06 17.15 90.09 18.95 91.81 20.92C93.53 22.90 95.06 25.13 96.26 27.44C97.47 29.74 98.38 32.26 99.03 34.75C99.67 37.25 100.00 39.86 100.13 42.40C100.27 44.94 100.12 47.51 99.83 50.00Z"
              pathLength="1"
              className="tp-sketch__line"
              fill="none"
              stroke="#2a170e"
              strokeWidth="1.8"
            />
          </svg>

          {/* Stickers */}
          <span className="tp-sketch__sticker font-scrawl">Available</span>
          {hasVideo && <span className="tp-sketch__video">▶ video</span>}
        </span>

        {/* Name & Details */}
        <span className="tp-sketch__name font-plush">{puppy.name}</span>
        <span className="tp-sketch__meta">
          {puppy.breed} · {puppy.genderLabel || puppy.gender} · {puppy.age}
        </span>
      </Link>
    </li>
  );
}
