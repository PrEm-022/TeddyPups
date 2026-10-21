'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { happyFamilies, reviews } from '@/data/testimonials';
import { siteConfig } from '@/data/site-config';

export default function HappyFamiliesPage() {
  const [activePhoto, setActivePhoto] = useState(null);

  const tilts = ['-1.2deg', '1.4deg', '-0.6deg', '1.8deg', '-1.5deg', '0.8deg'];

  return (
    <div data-page="families" className="tp-page min-h-screen">
      <section aria-labelledby="families-title" className="tp-memories">
        <div className="gutter mx-auto max-w-[110rem] pb-24 pt-10 md:pt-16">
          {/* Header Banner */}
          <div className="tp-memories__head max-w-3xl border-b border-cocoa/15 pb-8">
            <p className="font-scrawl text-lg text-toffee-ink">our wall of happy endings</p>
            <h1 id="families-title" className="font-plush text-giant tp-memories__title mt-1 flex items-center gap-3">
              <span>Happy families</span>
              <svg viewBox="0 0 48 44" className="size-8 text-toffee fill-none stroke-current" strokeWidth="3" aria-hidden="true">
                <path d="M24 40C10 30 4 22 4 14.5 4 8.7 8.6 4 14.3 4c4.1 0 7.6 2.4 9.7 6 2.1-3.6 5.6-6 9.7-6C39.4 4 44 8.7 44 14.5 44 22 38 30 24 40z" />
              </svg>
            </h1>
            <p className="mt-4 text-base text-cocoa/80 leading-relaxed">
              Nothing makes us happier than seeing our puppies thriving in their forever homes! Here are real, heartwarming moments shared by our wonderful clients across Dubai and the UAE.
            </p>
          </div>

          {/* Featured Client Reviews */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {reviews.map((rev, idx) => (
              <div
                key={idx}
                className="relative rounded-[2rem] border-[3px] border-cocoa bg-[#fff9ea] p-6 shadow-sm"
                style={{ transform: `rotate(${idx % 2 === 0 ? '-0.8deg' : '0.8deg'})` }}
              >
                <div className="flex items-center gap-1 text-toffee">
                  {'★'.repeat(5)}
                </div>
                <p className="mt-3 text-sm italic text-cocoa/90 leading-relaxed">"{rev.quote}"</p>
                <div className="mt-5 border-t border-cocoa/15 pt-3">
                  <p className="font-plush font-bold text-cocoa">{rev.author}</p>
                  <p className="text-xs text-toffee">{rev.puppy} · {rev.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Photo Gallery Grid */}
          <div className="mt-16">
            <div className="flex items-center justify-between pb-6">
              <h2 className="font-plush text-2xl text-cocoa">Family photo gallery ({happyFamilies.length})</h2>
              <span className="font-scrawl text-sm text-toffee-ink">click any picture to view full size</span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {happyFamilies.map((photo, idx) => {
                const tilt = tilts[idx % tilts.length];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhoto(photo)}
                    className="group relative aspect-square overflow-hidden rounded-2xl border-2 border-cocoa bg-milk shadow-sm transition hover:scale-105 hover:shadow-lg"
                    style={{ transform: `rotate(${tilt})` }}
                    aria-label="View family photo"
                  >
                    <Image
                      src={photo.url}
                      alt={photo.alt || 'Happy TeddyPups family'}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, 45vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-cocoa/20 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
                      <span className="rounded-full bg-milk/90 px-3 py-1 text-xs font-semibold text-cocoa shadow">
                        Zoom 🔍
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lightbox Modal */}
          {activePhoto && (
            <div
              className="fixed inset-0 z-[120] flex items-center justify-center bg-cocoa/80 p-4 backdrop-blur-sm"
              onClick={() => setActivePhoto(null)}
            >
              <div
                className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-[2.5rem] border-[4px] border-milk bg-milk p-2 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full bg-cocoa text-milk font-bold shadow-md hover:bg-toffee"
                  aria-label="Close image"
                >
                  ✕
                </button>
                <div className="relative aspect-square w-full max-w-xl overflow-hidden rounded-[2rem]">
                  <Image
                    src={activePhoto.url}
                    alt={activePhoto.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4 text-center">
                  <p className="font-scrawl text-base text-cocoa">A loving TeddyPups home in the UAE ♥</p>
                </div>
              </div>
            </div>
          )}

          {/* CTA Box */}
          <div className="mt-20 rounded-[2.5rem] border-[3px] border-cocoa bg-honey/30 p-8 text-center sm:p-12">
            <h2 className="font-plush text-3xl text-cocoa">Want to join our happy family?</h2>
            <p className="font-scrawl mx-auto mt-2 max-w-md text-lg text-toffee-ink">
              Meet our available teacup puppies or enquire for our next incoming litter!
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link href="/puppies" className="btn btn-primary">
                View available puppies
              </Link>
              <a
                href={siteConfig.getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
