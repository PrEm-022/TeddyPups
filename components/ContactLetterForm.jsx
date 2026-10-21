'use client';

import { useState } from 'react';
import { siteConfig } from '@/data/site-config';
import { puppies } from '@/data/puppies';

export default function ContactLetterForm({ preselectedPuppyId = '', puppyName = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    area: '',
    puppyId: preselectedPuppyId,
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Also construct a friendly WhatsApp message link if user wants instant reply
    const pup = puppies.find(p => p.id === formData.puppyId);
    const chosenPup = pup ? `${pup.name} (${pup.breed})` : puppyName || 'one of your puppies';
    const waText = `Hi TeddyPups! My name is ${formData.name || 'Friend'}. I'm writing from ${formData.area || 'Dubai'}. I'm interested in ${chosenPup}. ${formData.message ? `Note: ${formData.message}` : ''}`;
    
    // Optionally open WhatsApp after brief delay
    setTimeout(() => {
      window.open(`https://wa.me/971541676733?text=${encodeURIComponent(waText)}`, '_blank');
    }, 1200);
  };

  return (
    <div className="relative">
      {submitted ? (
        <div className="tp-letterform rounded-[2.5rem] border-[3px] border-cocoa bg-[#fff9ea] p-8 text-center shadow-md sm:p-12">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-honey/40 text-cocoa">
            <svg viewBox="0 0 64 64" className="size-10" fill="currentColor">
              <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
            </svg>
          </div>
          <h3 className="font-plush text-2xl text-cocoa">Your letter is on its way!</h3>
          <p className="font-scrawl mt-2 text-lg text-toffee-ink">
            Opening WhatsApp to connect you directly with Teddy's team in Downtown Dubai...
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="btn btn-outline mt-6"
          >
            Send another letter
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate={false} className="tp-letterform relative">
          {/* Post Stamp */}
          <span aria-hidden="true" className="tp-letter__stamp">
            <svg viewBox="0 0 64 64" className="size-9" aria-hidden="true" fill="currentColor">
              <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
            </svg>
          </span>

          <p className="font-scrawl tp-letterform__greeting">Dear TeddyPups,</p>

          <p className="tp-letterform__line">
            my name is{' '}
            <span className="tp-blank" style={{ '--size': '16ch' }}>
              <input
                aria-label="Your name (required)"
                autoComplete="name"
                required
                minLength={2}
                maxLength={80}
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="your name"
              />
            </span>
            , and you can reach me on{' '}
            <span className="tp-blank" style={{ '--size': '15ch' }}>
              <input
                aria-label="Phone or WhatsApp number with country code (required)"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                placeholder="+971 50 123 4567"
                name="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </span>{' '}
            or by email at{' '}
            <span className="tp-blank" style={{ '--size': '20ch' }}>
              <input
                aria-label="Email (optional)"
                type="email"
                autoComplete="email"
                placeholder="optional"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </span>
            .
          </p>

          <p className="tp-letterform__line">
            I live in{' '}
            <span className="tp-blank" style={{ '--size': '14ch' }}>
              <input
                aria-label="Your area (optional)"
                autoComplete="address-level2"
                maxLength={80}
                placeholder="e.g. Downtown Dubai"
                name="area"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              />
            </span>
            , and I'm curious about{' '}
            <span className="tp-blank tp-blank--select">
              <select
                name="puppyId"
                value={formData.puppyId}
                onChange={(e) => setFormData({ ...formData, puppyId: e.target.value })}
                aria-label="Puppy you're interested in"
              >
                <option value="">any puppy (not sure yet)</option>
                {puppies.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.breed}, {p.genderLabel || p.gender})
                  </option>
                ))}
              </select>
            </span>
            .
          </p>

          <textarea
            name="message"
            rows={4}
            maxLength={2000}
            placeholder="Anything else you'd like to tell us…"
            className="tp-letterform__note mt-4"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />

          <div className="tp-letterform__sign mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="font-scrawl text-cocoa/75">with love, a future puppy parent</p>
            <button type="submit" className="btn btn-primary">
              Post my letter
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
