import Link from 'next/link';
import { puppies } from '@/data/puppies';
import { featuredGoneHomePups } from '@/data/gone-home';
import PuppyGrid from '@/components/PuppyGrid';
import PuppyCard from '@/components/PuppyCard';
import PupBuddy from '@/components/PupBuddy';

export const metadata = {
  title: 'Available puppies',
  description:
    'Meet our available miniature and teacup puppies in Dubai. Health-checked, microchipped, and vaccinated Maltipoo, Pomeranian, Poodle, Cavapoo, and Shih Tzu puppies.',
};

export default function PuppiesPage() {
  // Pass only fields needed for filtering and card rendering (keeps full media/records out of RSC payload)
  const catalogPuppies = puppies.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    displayName: p.displayName,
    breed: p.breed,
    gender: p.gender,
    genderLabel: p.genderLabel,
    age: p.age,
    status: p.status,
    hasVideo: Boolean(p.media?.some((m) => m.kind === 'video')),
    cover: p.cover
      ? {
          url: p.cover.url,
          focalX: p.cover.focalX,
          focalY: p.cover.focalY,
          color: p.cover.color,
        }
      : null,
    origin: p.origin ? { slug: p.origin.slug } : null,
    collections: (p.collections || []).map((c) => ({ slug: c.slug })),
    breeds: (p.breeds || []).map((b) => ({ slug: b.slug })),
  }));

  return (
    <div data-page="pups" className="tp-page min-h-screen">
      <section aria-labelledby="pups-title" className="tp-sketchbook">
        <div className="gutter mx-auto max-w-[110rem] pb-24 pt-10 md:pt-16">
          {/* Sketchbook Header */}
          <div className="tp-sketchbook__head">
            <div className="tp-sketchbook__words">
              <p className="font-scrawl text-lg text-toffee-ink" data-reveal="true">
                from Teddy&apos;s sketchbook
              </p>
              <h1 id="pups-title" className="font-plush text-giant tp-sketchbook__title" data-reveal="true">
                Available puppies
                <svg aria-hidden="true" viewBox="0 0 400 24" preserveAspectRatio="none" className="tp-sketchbook__underline">
                  <path d="M4 15c40-9 70 5 112-2s70-9 112 0 74 8 116-1 38-4 52 1" pathLength="1" />
                </svg>
              </h1>
              <p className="tp-sketchbook__lede text-lede mt-6 max-w-[46ch] text-cocoa-soft" data-reveal="true">
                Every listing shows real photos of the actual puppy. Open a profile to see them all, then ask us about them on WhatsApp.
              </p>
            </div>

            {/* Self-portrait illustration of Teddy sketching */}
            <div className="tp-sketchbook__self" data-reveal="true">
              <PupBuddy pose="sit" facing="left" animated={false} label="Teddy, the TeddyPups puppy" />
              <span className="font-scrawl tp-sketchbook__caption">self-portrait</span>
            </div>
          </div>

          {/* Interactive Puppy Catalog Grid & Filter Box */}
          <div className="mt-12">
            <PuppyGrid puppies={catalogPuppies} />
          </div>
        </div>
      </section>

      {/* Already Gone Home Section */}
      <section aria-labelledby="gone-title" className="tp-gone-strip">
        <div className="gutter mx-auto flex max-w-[110rem] flex-col gap-10 md:flex-row md:items-center">
          <div className="md:w-1/3" data-reveal="true">
            <h2 id="gone-title" className="font-plush text-big">
              Already gone home
            </h2>
            <p className="mt-3 text-cocoa-soft">These puppies have found their families.</p>
            <Link className="btn btn-primary mt-6" href="/gone-home">
              See the puppies who&apos;ve gone home
            </Link>
          </div>
          <ul className="tp-gone-strip__row" aria-label="Some puppies who have gone home">
            {featuredGoneHomePups.map((pup, idx) => (
              <PuppyCard key={pup.slug} puppy={pup} index={idx} isSmall={true} />
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
