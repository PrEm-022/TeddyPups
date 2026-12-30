'use client';

import React, { useState, useId, useRef, useEffect } from 'react';
import { siteConfig } from '@/data/site-config';

function BlankInput({ name, label, error, size = 14, ...rest }) {
  return (
    <span className="tp-blank" style={{ '--size': `${size}ch` }}>
      <input
        name={name}
        aria-label={label}
        aria-invalid={!!error || undefined}
        aria-describedby={error ? `${name}-err` : undefined}
        {...rest}
      />
    </span>
  );
}

export default function ContactLetterForm({
  puppy,
  puppies = [],
  puppyName,
  success = {
    heading: 'Message received!',
    body: 'Thank you — our team will get back to you promptly. For the quickest reply, message us on WhatsApp.',
  },
  whatsappHref = '',
}) {
  const [phase, setPhase] = useState('writing'); // 'writing' | 'sealing' | 'posting' | 'sent'
  const [minHeight, setMinHeight] = useState(undefined);
  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    area: '',
    puppyId: puppy?.id || '',
    message: '',
    website: '',
  });

  const postRef = useRef(null);
  const formRef = useRef(null);
  const sentRef = useRef(null);
  const selectId = useId();
  const msgId = useId();

  // Scroll to status once sent
  useEffect(() => {
    if (phase !== 'sent' || !sentRef.current) return;
    sentRef.current.focus({ preventScroll: true });
    const top = sentRef.current.getBoundingClientRect().top;
    const headerH = 16 * parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 76;
    if (top < headerH + 8) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollBy({ top: top - headerH - 24, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, [phase]);

  // Focus first invalid element on error
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
    }
  }, [errors]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Honeypot check
    if (formData.website) {
      // Bot detected, silently show sent
      setPhase('sent');
      return;
    }

    const newErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please provide your name (at least 2 letters).';
    }

    const cleanPhone = formData.phone.replace(/[^\d+]/g, '');
    if (!formData.phone.trim() || cleanPhone.length < 7) {
      newErrors.phone = 'Please provide a valid phone or WhatsApp number.';
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setErrorMessage('Please check the highlighted fields below:');
      return;
    }

    setErrors({});
    setErrorMessage('');

    // Lock container height for smooth 3D envelope & mailbox transition
    setMinHeight(postRef.current?.offsetHeight);
    setPhase('sealing');

    const timers = [
      setTimeout(() => setPhase('posting'), 750),
      setTimeout(() => {
        setMinHeight(undefined);
        setPhase('sent');
      }, 1750),
    ];

    return () => timers.forEach(clearTimeout);
  };

  // Find interested puppy name for WhatsApp link
  const selectedPuppy = puppies.find((p) => p.id === formData.puppyId);
  const pupLabel = puppy?.label || puppyName || selectedPuppy?.label || 'any available puppy';

  const computedWaHref =
    whatsappHref ||
    `https://wa.me/9587023159?text=${encodeURIComponent(
      `Hi TeddyPups! My name is ${formData.name.trim()}.\nPhone: ${formData.phone.trim()}${
        formData.email.trim() ? `\nEmail: ${formData.email.trim()}` : ''
      }${formData.area.trim() ? `\nLocation: ${formData.area.trim()}` : ''}\nInterested in: ${pupLabel}${
        formData.message.trim() ? `\n\nNote: ${formData.message.trim()}` : ''
      }`
    )}`;

  return (
    <div ref={postRef} className="tp-post" data-phase={phase} style={{ minHeight }}>
      {phase !== 'sent' && (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="tp-letterform"
          aria-hidden={phase !== 'writing' || undefined}
          inert={phase !== 'writing'}
        >
          {/* Paw print stamp in top right */}
          <span aria-hidden="true" className="tp-letter__stamp">
            <svg viewBox="0 0 64 64" className="size-9" aria-hidden="true" fill="currentColor">
              <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
            </svg>
          </span>

          <p className="font-scrawl tp-letterform__greeting">Dear TeddyPups,</p>

          {/* Validation alert */}
          {errorMessage && (
            <div role="alert" className="tp-letterform__alert">
              <p className="font-semibold">{errorMessage}</p>
              {Object.keys(errors).length > 0 && (
                <ul>
                  {Object.entries(errors).map(([field, err]) => (
                    <li key={field} id={`${field}-err`}>
                      {err}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Letter line 1: name, phone, email */}
          <p className="tp-letterform__line">
            my name is{' '}
            <BlankInput
              name="name"
              label="Your name (required)"
              autoComplete="name"
              required
              minLength={2}
              maxLength={80}
              size={16}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={errors.name}
            />
            , and you can reach me on{' '}
            <BlankInput
              name="phone"
              label="Phone or WhatsApp number with country code (required)"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              size={15}
              placeholder="9587023159"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              error={errors.phone}
            />{' '}
            or by email at{' '}
            <BlankInput
              name="email"
              label="Email (optional)"
              type="email"
              autoComplete="email"
              size={20}
              placeholder="optional"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              error={errors.email}
            />
            .
          </p>

          {/* Letter line 2: area, puppy selection */}
          <p className="tp-letterform__line">
            I live in{' '}
            <BlankInput
              name="area"
              label="Your area (optional)"
              autoComplete="address-level2"
              maxLength={80}
              size={13}
              placeholder="e.g. Dubai Marina"
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              error={errors.area}
            />
            , and I&apos;m curious about{' '}
            {puppy ? (
              <span className="tp-blank" style={{ '--size': '22ch' }}>
                <input
                  type="text"
                  readOnly
                  value={puppy.label}
                  aria-label="Puppy you're interested in"
                  className="font-bold text-toffee-ink"
                />
                <input type="hidden" name="puppyId" value={puppy.id} />
              </span>
            ) : (
              <span className="tp-blank tp-blank--select">
                <label htmlFor={selectId} className="sr-only">
                  Puppy you&apos;re interested in (optional)
                </label>
                <select
                  id={selectId}
                  name="puppyId"
                  value={formData.puppyId}
                  onChange={(e) => setFormData({ ...formData, puppyId: e.target.value })}
                >
                  <option value="">any puppy (not sure yet)</option>
                  {puppies.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </span>
            )}
            .
          </p>

          {/* Optional message note */}
          <label htmlFor={msgId} className="sr-only">
            Your message (optional)
          </label>
          <textarea
            id={msgId}
            name="message"
            rows={4}
            maxLength={2000}
            placeholder="Anything else you'd like to tell us…"
            className="tp-letterform__note"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            aria-invalid={!!errors.message || undefined}
          />

          {/* Honeypot field */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </label>
          </div>

          {/* Signoff and button */}
          <div className="tp-letterform__sign">
            <p className="font-scrawl">with love, a future puppy parent</p>
            <button
              type="submit"
              disabled={phase !== 'writing'}
              className="btn btn-primary disabled:opacity-70"
            >
              {phase !== 'writing' ? 'Sealing the envelope…' : 'Post my letter'}
            </button>
          </div>
        </form>
      )}

      {/* 3D Envelope & Mailbox Animation Scene */}
      {(phase === 'sealing' || phase === 'posting') && (
        <div aria-hidden="true" className="tp-post__scene">
          <svg viewBox="0 0 160 112" className="tp-post__envelope">
            <rect x="4" y="18" width="152" height="90" rx="6" fill="#fffdf8" stroke="#2a170e" strokeWidth="4" />
            <path d="M6 104 64 62M154 104 96 62" fill="none" stroke="#2a170e" strokeWidth="3" strokeLinecap="round" />
            <path
              className="tp-post__flap"
              d="M6 22 80 74 154 22"
              fill="#fbe3b4"
              stroke="#2a170e"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <circle cx="80" cy="72" r="11" fill="#a24a1a" stroke="#2a170e" strokeWidth="3" />
          </svg>
          <svg viewBox="0 0 200 260" className="tp-post__box">
            <rect x="86" y="170" width="28" height="86" fill="#5a3a28" stroke="#2a170e" strokeWidth="4" />
            <path
              d="M30 70a70 54 0 0 1 140 0v104H30z"
              fill="#c2622b"
              stroke="#2a170e"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <rect x="58" y="86" width="84" height="14" rx="7" fill="#2a170e" />
            <path d="M44 128h112" stroke="#2a170e" strokeWidth="3" strokeLinecap="round" opacity=".35" />
            <g className="tp-post__flag">
              <path d="M170 120V64" stroke="#2a170e" strokeWidth="5" strokeLinecap="round" />
              <path d="M170 64h22v16h-22" fill="#f2be6b" stroke="#2a170e" strokeWidth="4" strokeLinejoin="round" />
            </g>
          </svg>
        </div>
      )}

      {/* Sent confirmation status */}
      {phase === 'sent' && (
        <div ref={sentRef} tabIndex={-1} role="status" className="tp-post__sent">
          <svg viewBox="0 0 200 150" aria-hidden="true" className="tp-post__box tp-post__box--sent">
            <rect x="86" y="96" width="28" height="52" fill="#5a3a28" stroke="#2a170e" strokeWidth="4" />
            <path
              d="M30 50a70 44 0 0 1 140 0v52H30z"
              fill="#c2622b"
              stroke="#2a170e"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <rect x="58" y="58" width="84" height="12" rx="6" fill="#2a170e" />
            <path d="M170 92V22" stroke="#2a170e" strokeWidth="5" strokeLinecap="round" />
            <path d="M170 22h22v16h-22" fill="#f2be6b" stroke="#2a170e" strokeWidth="4" strokeLinejoin="round" />
          </svg>
          <p className="font-plush mt-4 text-[2rem]">{success?.heading || 'Message received!'}</p>
          <p className="mx-auto mt-2 max-w-[40ch] text-cocoa-soft">
            {success?.body ||
              'Thank you — our team will get back to you promptly. For the quickest reply, message us on WhatsApp.'}
          </p>
          <a
            href={computedWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mt-6"
          >
            WhatsApp us
          </a>
        </div>
      )}
    </div>
  );
}
