'use client';

import { useState, useMemo } from 'react';
import PuppyCard from './PuppyCard';
import PupBuddy from './PupBuddy';

const ALL_BREEDS = [
  { slug: 'maltipoo', name: 'Maltipoo' },
  { slug: 'pomeranian', name: 'Pomeranian' },
  { slug: 'poodle', name: 'Poodle' },
  { slug: 'cavapoo', name: 'Cavapoo' },
  { slug: 'shih-tzu', name: 'Shih Tzu' },
];

export default function PuppyGrid({ puppies = [] }) {
  const [selectedWhere, setSelectedWhere] = useState('all'); // 'all', 'local', 'imported', 'korean-teacup'
  const [selectedBreed, setSelectedBreed] = useState(''); // '' or breed slug
  const [selectedGender, setSelectedGender] = useState(''); // '' or 'male' or 'female'

  const hasLocal = useMemo(() => puppies.some((p) => p.origin?.slug === 'local'), [puppies]);
  const hasKoreanTeacup = useMemo(
    () => puppies.some((p) => p.collections?.some((c) => c.slug === 'korean-teacup')),
    [puppies]
  );

  const activeBreeds = useMemo(() => {
    return ALL_BREEDS.filter((b) =>
      puppies.some(
        (p) =>
          p.breeds?.some((pb) => pb.slug === b.slug) ||
          p.breed?.toLowerCase().includes(b.name.toLowerCase())
      )
    );
  }, [puppies]);

  const hasActiveFilter = selectedWhere !== 'all' || selectedBreed !== '' || selectedGender !== '';

  const clearFilters = () => {
    setSelectedWhere('all');
    setSelectedBreed('');
    setSelectedGender('');
  };

  const filteredPuppies = useMemo(() => {
    return puppies.filter((p) => {
      // Where filter
      if (selectedWhere === 'local' && p.origin?.slug !== 'local') return false;
      if (selectedWhere === 'imported' && p.origin?.slug !== 'imported') return false;
      if (selectedWhere === 'korean-teacup' && !p.collections?.some((c) => c.slug === 'korean-teacup'))
        return false;

      // Breed filter
      if (selectedBreed) {
        const matchesBreedSlug = p.breeds?.some((b) => b.slug === selectedBreed);
        const matchesBreedName = p.breed?.toLowerCase().includes(selectedBreed.replace('-', ' '));
        if (!matchesBreedSlug && !matchesBreedName) return false;
      }

      // Gender filter
      if (selectedGender) {
        if (p.gender !== selectedGender && p.gender !== 'male-female') return false;
      }

      return true;
    });
  }, [puppies, selectedWhere, selectedBreed, selectedGender]);

  return (
    <div>
      {/* Filter Box with Taped Sketchpad Styling */}
      <div role="group" aria-label="Filter puppies" className="tp-sketchpad flex flex-col gap-4">
        {/* Row 1: where */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-scrawl mr-1 w-full shrink-0 text-cocoa-soft sm:w-28">where</span>
          <button
            type="button"
            aria-pressed={selectedWhere === 'all'}
            onClick={() => setSelectedWhere('all')}
            className="tp-sticker-chip"
          >
            Everywhere
          </button>
          {hasLocal && (
            <button
              type="button"
              aria-pressed={selectedWhere === 'local'}
              onClick={() => setSelectedWhere(selectedWhere === 'local' ? 'all' : 'local')}
              className="tp-sticker-chip"
            >
              In Dubai
            </button>
          )}
          <button
            type="button"
            aria-pressed={selectedWhere === 'imported'}
            onClick={() => setSelectedWhere(selectedWhere === 'imported' ? 'all' : 'imported')}
            className="tp-sticker-chip"
          >
            Imported
          </button>
          {hasKoreanTeacup && (
            <button
              type="button"
              aria-pressed={selectedWhere === 'korean-teacup'}
              onClick={() => setSelectedWhere(selectedWhere === 'korean-teacup' ? 'all' : 'korean-teacup')}
              className="tp-sticker-chip"
            >
              Korean Teacup
            </button>
          )}
        </div>

        {/* Row 2: breed */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-scrawl mr-1 w-full shrink-0 text-cocoa-soft sm:w-28">breed</span>
          {activeBreeds.map((b) => (
            <button
              key={b.slug}
              type="button"
              aria-pressed={selectedBreed === b.slug}
              onClick={() => setSelectedBreed(selectedBreed === b.slug ? '' : b.slug)}
              className="tp-sticker-chip"
            >
              {b.name}
            </button>
          ))}
        </div>

        {/* Row 3: boy or girl */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-scrawl mr-1 w-full shrink-0 text-cocoa-soft sm:w-28">boy or girl</span>
          <button
            type="button"
            aria-pressed={selectedGender === 'male'}
            onClick={() => setSelectedGender(selectedGender === 'male' ? '' : 'male')}
            className="tp-sticker-chip"
          >
            Boys
          </button>
          <button
            type="button"
            aria-pressed={selectedGender === 'female'}
            onClick={() => setSelectedGender(selectedGender === 'female' ? '' : 'female')}
            className="tp-sticker-chip"
          >
            Girls
          </button>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={clearFilters}
              className="link-ink ml-auto text-[0.95rem] font-semibold hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results Count Line */}
      <p className="font-scrawl mt-10 text-lg text-[var(--ink-soft)]" aria-live="polite">
        {filteredPuppies.length === 1 ? '1 puppy' : `${filteredPuppies.length} puppies`}{' '}
        {hasActiveFilter ? 'match' : 'looking for a home'}
      </p>

      {/* Grid of Available Puppies */}
      {filteredPuppies.length > 0 ? (
        <ul className="tp-sketches mt-8">
          {filteredPuppies.map((pup, idx) => (
            <PuppyCard key={pup.id || pup.slug} puppy={pup} index={idx} />
          ))}
        </ul>
      ) : (
        <div className="tp-sketchpad mt-10 grid items-center gap-6 md:grid-cols-[auto_1fr] md:gap-10">
          <PupBuddy pose="sit" act="tilt" className="mx-auto w-44 md:w-52" label="Teddy, tilting his head" />
          <div>
            <p className="font-plush text-big">No puppies match just now.</p>
            <p className="mt-3 max-w-[48ch] text-cocoa-soft">
              Tell us what you're hoping for and we'll let you know what's in our showroom or what we can bring in for you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/9587023159?text=Hi%20TeddyPups!%20I'd%20love%20to%20know%20more%20about%20your%20puppies."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Ask on WhatsApp
              </a>
              <button type="button" onClick={clearFilters} className="btn btn-ghost">
                Show all puppies
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
