'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ImageGallery({ media = [], puppyName = 'Puppy' }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!media || media.length === 0) return null;

  const currentMedia = media[activeIndex] || media[0];
  const isVideo = currentMedia.kind === 'video';

  return (
    <div className="flex flex-col gap-4">
      {/* Main Media Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] border-[3px] border-cocoa bg-honey/10 shadow-lg">
        {isVideo ? (
          <video
            key={currentMedia.url}
            src={currentMedia.url}
            poster={currentMedia.poster?.url}
            controls
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <Image
            key={currentMedia.url}
            src={currentMedia.url}
            alt={currentMedia.alt || `${puppyName} photo`}
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="object-cover"
            style={{ objectPosition: 'center 40%' }}
          />
        )}

        {/* Video / Photo Indicator Pill */}
        <div className="absolute left-4 top-4 rounded-full bg-cocoa/80 px-3.5 py-1 text-xs font-semibold text-milk backdrop-blur-sm">
          {isVideo ? '▶ Video Clip' : `Photo ${activeIndex + 1} of ${media.length}`}
        </div>
      </div>

      {/* Thumbnails Strip */}
      {media.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {media.map((item, idx) => {
            const isActive = idx === activeIndex;
            const thumbUrl = item.kind === 'video' ? item.poster?.url || item.url : item.url;
            return (
              <button
                key={item.id || idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative aspect-square w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition-all ${
                  isActive
                    ? 'border-toffee ring-2 ring-toffee/50 scale-105'
                    : 'border-cocoa/30 opacity-70 hover:opacity-100'
                }`}
                aria-label={`View media ${idx + 1}`}
              >
                <Image
                  src={thumbUrl}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
                {item.kind === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center bg-cocoa/40 text-milk text-xs font-bold">
                    ▶
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
