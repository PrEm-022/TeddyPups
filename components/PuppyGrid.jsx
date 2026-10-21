'use client';

import { useState } from 'react';
import Link from 'next/link';
import PuppyCard from './PuppyCard';

export default function PuppyGrid({ puppies = [] }) {
  const [selectedOrigin, setSelectedOrigin] = useState('all'); // 'all', 'local', 'imported'
  const [selectedBreed, setSelectedBreed] = useState('all'); // 'all', 'maltipoo', 'pomeranian', etc.

  const breeds = [
    { label: 'All breeds', value: 'all' },
    { label: 'Maltipoo', value: 'maltipoo' },
    { label: 'Pomeranian', value: 'pomeranian' },
    { label: 'Poodle', value: 'poodle' },
    { label: 'Cavapoo', value: 'cavapoo' },
    { label: 'Shih Tzu', value: 'shih-tzu' },
  ];

  const filteredPuppies = puppies.filter((pup) => {
    // Filter by origin
    if (selectedOrigin !== 'all') {
      const pupOrigin = pup.origin?.slug?.toLowerCase();
      if (pupOrigin !== selectedOrigin) return false;
    }

    // Filter by breed
    if (selectedBreed !== 'all') {
      const pupBreed = pup.breed?.toLowerCase();
      if (!pupBreed?.includes(selectedBreed.replace('-', ' '))) return false;
    }

    return true;
  });

  return (
    <div className="mt-8">
      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cocoa/15 pb-6">
        {/* Origin Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-scrawl text-sm text-cocoa/70 mr-1">Origin:</span>
          <button
            type="button"
            onClick={() => setSelectedOrigin('all')}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              selectedOrigin === 'all'
                ? 'bg-cocoa text-milk'
                : 'bg-milk border border-cocoa/25 text-cocoa hover:border-cocoa'
            }`}
          >
            All puppies
          </button>
          <button
            type="button"
            onClick={() => setSelectedOrigin('local')}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              selectedOrigin === 'local'
                ? 'bg-cocoa text-milk'
                : 'bg-milk border border-cocoa/25 text-cocoa hover:border-cocoa'
            }`}
          >
            Local (Dubai showroom)
          </button>
          <button
            type="button"
            onClick={() => setSelectedOrigin('imported')}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              selectedOrigin === 'imported'
                ? 'bg-cocoa text-milk'
                : 'bg-milk border border-cocoa/25 text-cocoa hover:border-cocoa'
            }`}
          >
            Imported on request
          </button>
        </div>

        {/* Link to Gone Home */}
        <Link
          href="/gone-home"
          className="inline-flex items-center gap-2 text-sm font-semibold text-toffee hover:underline"
        >
          <span>View puppies gone home (26)</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* Breed Pills */}
      <div className="flex flex-wrap items-center gap-2 pt-4">
        <span className="font-scrawl text-sm text-cocoa/70 mr-1">Breed:</span>
        {breeds.map((b) => (
          <button
            key={b.value}
            type="button"
            onClick={() => setSelectedBreed(b.value)}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider transition ${
              selectedBreed === b.value
                ? 'bg-toffee text-milk shadow-sm'
                : 'bg-milk border border-cocoa/20 text-cocoa hover:bg-honey/20'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between">
        <p className="font-scrawl text-sm text-toffee-ink">
          showing {filteredPuppies.length} {filteredPuppies.length === 1 ? 'puppy' : 'puppies'} from Teddy's collection
        </p>
      </div>

      {/* Puppy Grid */}
      {filteredPuppies.length > 0 ? (
        <ul className="tp-sketches mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {filteredPuppies.map((pup, idx) => (
            <PuppyCard key={pup.id || pup.slug} puppy={pup} index={idx} />
          ))}
        </ul>
      ) : (
        <div className="my-20 text-center">
          <p className="font-plush text-2xl text-cocoa">No puppies found for this filter</p>
          <p className="font-scrawl mt-2 text-toffee-ink">Try resetting your origin or breed filter above</p>
          <button
            type="button"
            onClick={() => {
              setSelectedOrigin('all');
              setSelectedBreed('all');
            }}
            className="btn btn-primary mt-6"
          >
            Show all puppies
          </button>
        </div>
      )}
    </div>
  );
}
