import Link from 'next/link';
import Image from 'next/image';

const WASH_COLORS = ['#f2be6b', '#f9cdbf', '#bfddf5', '#fbe3b4', '#e8c39a'];
const INK_COLORS = ['#c2622b', '#a24a1a', '#2a170e', '#d4893f'];
const DOODLE_KINDS = ['sparkle', 'heart', 'dashes', 'swirl', 'dots', 'paw'];
const PAW_PATH =
  'M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z';

function getPrng(seedStr = '') {
  let t = 0x811c9dc5;
  for (let a of seedStr) {
    t = Math.imul(t ^ a.charCodeAt(0), 0x1000193);
  }
  let a = t >>> 0;
  return () => {
    let e = (a = (a + 0x6d2b79f5) >>> 0);
    e = Math.imul(e ^ (e >>> 15), 1 | e);
    return (((e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ (e >>> 14)) >>> 0) / 0x100000000;
  };
}

const fmt = (n) => n.toFixed(2);

function generatePoints(prng, radius, amplitude, count = 40, startAngle = 0, totalAngle = 2 * Math.PI) {
  let offsets = [6.28 * prng(), 6.28 * prng(), 6.28 * prng()];
  let stretch = 1 + (prng() - 0.5) * 0.05;
  let points = [];
  for (let i = 0; i < count; i++) {
    let angle = startAngle + (i / (totalAngle >= 2 * Math.PI ? count : count - 1)) * totalAngle;
    let r =
      radius +
      amplitude *
        (0.55 * Math.sin(2 * angle + offsets[0]) +
          0.3 * Math.sin(3 * angle + offsets[1]) +
          0.15 * Math.sin(5 * angle + offsets[2]));
    points.push([50 + Math.cos(angle) * r * stretch, 50 + (Math.sin(angle) * r) / stretch]);
  }
  return points;
}

function pointsToPath(points, closed = true) {
  let len = points.length;
  let pt = (idx) => points[closed ? (idx + len) % len : Math.min(len - 1, Math.max(0, idx))];
  let d = `M${fmt(points[0][0])} ${fmt(points[0][1])}`;
  let count = closed ? len : len - 1;
  for (let i = 0; i < count; i++) {
    let pPrev = pt(i - 1);
    let pCurr = pt(i);
    let pNext = pt(i + 1);
    let pNext2 = pt(i + 2);
    let cp1 = [pCurr[0] + (pNext[0] - pPrev[0]) / 6, pCurr[1] + (pNext[1] - pPrev[1]) / 6];
    let cp2 = [pNext[0] - (pNext2[0] - pCurr[0]) / 6, pNext[1] - (pNext2[1] - pCurr[1]) / 6];
    d += `C${fmt(cp1[0])} ${fmt(cp1[1])} ${fmt(cp2[0])} ${fmt(cp2[1])} ${fmt(pNext[0])} ${fmt(pNext[1])}`;
  }
  return closed ? `${d}Z` : d;
}

function getSketchGeometry(slug) {
  const prng = getPrng(slug);
  const mask = pointsToPath(generatePoints(prng, 45.5, 2.6), true);
  const outline = pointsToPath(generatePoints(prng, 47.8, 3.1), true);
  const startAng = prng() * Math.PI * 2;
  const retrace = pointsToPath(generatePoints(prng, 49, 3.4, 30, startAng, Math.PI * (1.15 + 0.5 * prng())), false);
  const wash = {
    d: pointsToPath(generatePoints(prng, 46.5, 3.6), true),
    dx: (prng() - 0.5) * 9,
    dy: 3 + 4 * prng(),
    color: WASH_COLORS[Math.floor(prng() * WASH_COLORS.length)],
  };
  const tilt = (prng() - 0.5) * 5;

  const sectors = [[0.86, 1.08], [1.16, 1.42], [-0.08, 0.16]]
    .map((z) => ({ z, k: prng() }))
    .sort((a, b) => a.k - b.k)
    .map((e) => e.z);

  const numDoodles = 2 + Math.floor(2 * prng());
  const doodles = [];
  const usedKinds = new Set();

  for (let i = 0; i < numDoodles; i++) {
    let kind = DOODLE_KINDS[Math.floor(prng() * DOODLE_KINDS.length)];
    if (usedKinds.has(kind)) {
      kind = DOODLE_KINDS.find((k) => !usedKinds.has(k)) || kind;
    }
    usedKinds.add(kind);
    const [minA, maxA] = sectors[i];
    const angle = Math.PI * (minA + prng() * (maxA - minA));
    const dist = 55 + 4 * prng();
    doodles.push({
      kind,
      x: 50 + Math.cos(angle) * dist,
      y: 50 + Math.sin(angle) * dist,
      rot: (prng() - 0.5) * 50,
      size: 0.85 + 0.35 * prng(),
      ink: INK_COLORS[Math.floor(prng() * INK_COLORS.length)],
    });
  }

  return { mask, outline, retrace, wash, tilt, doodles };
}

function SketchDoodle({ d }) {
  const transform = `translate(${d.x.toFixed(1)} ${d.y.toFixed(1)}) rotate(${d.rot.toFixed(0)}) scale(${d.size.toFixed(2)})`;
  const strokeProps = {
    fill: 'none',
    stroke: d.ink,
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  return (
    <g transform={transform}>
      <g className="tp-sketch__doodle">
        {d.kind === 'sparkle' && (
          <path
            d="M0 -6c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6z"
            fill={d.ink}
          />
        )}
        {d.kind === 'heart' && (
          <path
            d="M0 5C-4.6 1.8-6.4-.8-6.4-3.2c0-1.9 1.5-3.3 3.3-3.3 1.3 0 2.4.7 3.1 1.9.7-1.2 1.8-1.9 3.1-1.9 1.8 0 3.3 1.4 3.3 3.3C6.4-.8 4.6 1.8 0 5z"
            {...strokeProps}
          />
        )}
        {d.kind === 'dashes' && <path d="M-5 -5l4 2M-6 0h5M-5 5l4 -2" {...strokeProps} />}
        {d.kind === 'swirl' && (
          <path
            d="M0 0c1.6-.6 2.4 1.4.8 2.6-2 1.4-4.6-.4-4-3 .7-3 4.8-3.8 6.8-1.2 2.4 3-0.2 7.4-3.8 7.2"
            {...strokeProps}
          />
        )}
        {d.kind === 'dots' && (
          <g fill={d.ink}>
            <circle cx="-4" cy="1" r="1.2" />
            <circle cx="0" cy="-2" r="1.2" />
            <circle cx="4" cy="1" r="1.2" />
          </g>
        )}
        {d.kind === 'paw' && (
          <path
            d={PAW_PATH}
            transform="scale(.17) translate(-32 -34)"
            fill={d.ink}
            opacity={0.85}
          />
        )}
      </g>
    </g>
  );
}

function getMaskDataUrl(pathD) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${pathD}" fill="#000"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export default function PuppyCard({ puppy, index = 0, isSmall = false }) {
  const sketch = getSketchGeometry(puppy.slug || 'pup');
  const maskUrl = getMaskDataUrl(sketch.mask);

  const hasVideo = puppy.hasVideo ?? Boolean(puppy.media?.some((m) => m.kind === 'video'));
  const imageUrl = puppy.cover?.url || puppy.imageUrl || puppy.media?.[0]?.url;

  const focalX = puppy.cover?.focalX ?? 0.5;
  const focalY = puppy.cover?.focalY ?? 0.5;
  const focalPosition = `${(focalX * 100).toFixed(1)}% ${(focalY * 100).toFixed(1)}%`;

  const displayName = puppy.displayName || puppy.name || puppy.breed;
  const gender = puppy.genderLabel || (puppy.gender === 'male' ? 'Boy' : puppy.gender === 'female' ? 'Girl' : '');
  const statusLabel = puppy.status === 'rehomed' ? 'Gone home' : 'Available';

  const ariaLabel = isSmall
    ? `${displayName}, ${puppy.breed || ''}, ${gender.toLowerCase()}, ${puppy.age || ''}, gone home`
    : `${displayName}${puppy.name ? `, ${puppy.breed}` : ''}, ${gender.toLowerCase()}${puppy.age ? `, ${puppy.age}` : ''}, ${statusLabel.toLowerCase()}`;

  return (
    <li>
      <Link
        href={`/puppies/${puppy.slug}`}
        className={`tp-sketch${isSmall ? ' tp-sketch--small' : ''}`}
        data-reveal="true"
        style={{
          '--tilt': `${sketch.tilt.toFixed(2)}deg`,
          '--d': `${(index % 8) * 70}ms`,
          '--wash': sketch.wash.color,
        }}
        aria-label={ariaLabel}
      >
        <span className="tp-sketch__frame">
          {/* Organic watercolor wash SVG background */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="tp-sketch__wash"
            style={{ translate: `${sketch.wash.dx.toFixed(1)}% ${sketch.wash.dy.toFixed(1)}%` }}
          >
            <path d={sketch.wash.d} />
          </svg>

          {/* Organic clipped puppy photo */}
          <span
            className="tp-sketch__photo"
            style={{
              '--pup-mask': maskUrl,
            }}
          >
            {imageUrl && (
              <Image
                src={imageUrl}
                alt={displayName}
                fill
                sizes={
                  isSmall
                    ? '(min-width: 1024px) 12vw, 25vw'
                    : '(min-width: 1536px) 17rem, (min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw'
                }
                preload={index === 0 && !isSmall}
                className="object-cover"
                style={{
                  objectPosition: focalPosition,
                  backgroundColor: puppy.cover?.color || '#e8e8e8',
                }}
              />
            )}
          </span>

          {/* Hand-drawn ink contours & doodles */}
          <svg aria-hidden="true" viewBox="0 0 100 100" className="tp-sketch__ink">
            <path d={sketch.outline} pathLength="1" className="tp-sketch__line" />
            <path d={sketch.retrace} pathLength="1" className="tp-sketch__line tp-sketch__line--retrace" />
            {sketch.doodles.map((d, i) => (
              <SketchDoodle key={i} d={d} />
            ))}
          </svg>

          {/* Stickers */}
          {!isSmall && <span className="tp-sketch__sticker font-scrawl">{statusLabel}</span>}
          {hasVideo && !isSmall && <span className="tp-sketch__video">▶ video</span>}
          {isSmall && <span className="tp-sketch__sticker tp-sketch__sticker--home font-scrawl">gone home ♥</span>}
        </span>

        {/* Puppy Name */}
        <span className="tp-sketch__name font-plush">{displayName}</span>

        {/* Metadata for main listing */}
        {!isSmall && (
          <span className="tp-sketch__meta">
            {puppy.name ? `${puppy.breed} · ` : ''}
            {gender.toLowerCase()}
            {puppy.age ? ` · ${puppy.age}` : ''}
          </span>
        )}
      </Link>
    </li>
  );
}
