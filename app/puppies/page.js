import { puppies } from '@/data/puppies';
import PuppyGrid from '@/components/PuppyGrid';

export const metadata = {
  title: 'Available puppies',
  description:
    'Meet our available miniature and teacup puppies in Dubai. Health-checked, microchipped, and vaccinated Maltipoo, Pomeranian, Poodle, Cavapoo, and Shih Tzu puppies.',
};

export default function PuppiesPage() {
  return (
    <div data-page="pups" className="tp-page min-h-screen">
      <section aria-labelledby="pups-title" className="tp-sketchbook">
        <div className="gutter mx-auto max-w-[110rem] pb-24 pt-10 md:pt-16">
          {/* Sketchbook Header */}
          <div className="tp-sketchbook__head flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-cocoa/15 pb-8">
            <div className="tp-sketchbook__words max-w-2xl">
              <p className="font-scrawl text-lg text-toffee-ink" data-reveal="true">
                from Teddy's sketchbook
              </p>
              <h1 id="pups-title" className="font-plush text-giant tp-sketchbook__title mt-1" data-reveal="true">
                Available puppies
              </h1>
              <p className="mt-4 text-base text-cocoa/80 leading-relaxed">
                Meet our healthy, vaccinated, and microchipped teacup and miniature puppies. Visit them in person at our
                Downtown Dubai showroom or arrange a bespoke import from our vetted global breeders.
              </p>
            </div>

            {/* Self-portrait illustration of Teddy sketching */}
            <div className="flex items-center gap-3 self-start md:self-end">
              <div className="rounded-2xl border-2 border-cocoa/15 bg-honey/30 p-3 text-center">
                <svg viewBox="0 0 64 64" className="size-12 text-cocoa" aria-hidden="true" fill="currentColor">
                  <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
                </svg>
                <span className="font-scrawl block text-xs text-cocoa/70 mt-1">sketchbook</span>
              </div>
            </div>
          </div>

          {/* Interactive Puppy Catalog Grid */}
          <PuppyGrid puppies={puppies} />
        </div>
      </section>
    </div>
  );
}
