'use client';

import React, { useState, useMemo, useId, useRef, useEffect, Fragment } from 'react';
import PupBuddy from '@/components/PupBuddy';

const TILTS = [-1.6, 1.2, -0.8, 1.8, -1.2, 0.7, -1.9, 1.4];
const PIN_COLORS = ['var(--color-toffee)', 'var(--color-sky-deep)', '#d9a13c', '#c45a6a'];

function Highlight({ text, query }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 ? <mark key={idx}>{part}</mark> : <Fragment key={idx}>{part}</Fragment>
      )}
    </>
  );
}

export default function FAQNoticeBoard({ faqs = [], askHref }) {
  const [openId, setOpenId] = useState(null);
  const [query, setQuery] = useState('');
  const [isRevealed, setIsRevealed] = useState(false);
  const [pupPose, setPupPose] = useState('sit');
  const [pupSpeech, setPupSpeech] = useState(null);
  const inputRef = useRef(null);
  const searchId = useId();

  // Trigger smooth staggered cascade entrance animation on page mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsRevealed(true);
    }, 60);
    return () => clearTimeout(timer);
  }, []);

  const trimmed = query.trim();
  const normalizedQuery = trimmed.toLowerCase();

  const filteredFaqs = useMemo(() => {
    if (!normalizedQuery) return faqs;
    return faqs.filter((faq) =>
      `${faq.question} ${faq.answer}`.toLowerCase().includes(normalizedQuery)
    );
  }, [faqs, normalizedQuery]);

  const isOpen = Boolean(openId || trimmed);

  const handleTeddyClick = () => {
    const poses = ['beg', 'hop', 'bow', 'sniff'];
    const randomPose = poses[Math.floor(Math.random() * poses.length)];
    const greetings = ['Woof! 🐾', 'Sniffing answers! ✨', 'Ask us anytime! 🐶', 'Always here 24/7! 💛'];
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];

    setPupPose(randomPose);
    setPupSpeech(randomGreeting);

    setTimeout(() => {
      setPupPose('sit');
      setPupSpeech(null);
    }, 2500);
  };

  return (
    <div className="tp-notes" data-open={isOpen ? '' : undefined}>
      {/* Sidebar with search, counter, teddy, and WhatsApp CTA */}
      <aside className="tp-notes__side" aria-label="Find a question">
        <label htmlFor={searchId} className="font-scrawl tp-notes__label">
          sniff out a question
        </label>
        <div className="tp-notes__search">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="tp-notes__lens">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
          <input
            ref={inputRef}
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="delivery, Korea, vaccinated…"
            autoComplete="off"
            style={{
              paddingRight: query ? '3.4rem' : '1.4rem',
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="tp-notes__clear-btn"
              aria-label="Clear search input"
              title="Clear search"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </div>

        <p className="tp-notes__count" aria-live="polite">
          {trimmed
            ? `${filteredFaqs.length} ${filteredFaqs.length === 1 ? 'note' : 'notes'} found`
            : `${faqs.length} notes on the board`}
        </p>

        <div
          className="tp-notes__teddy group cursor-pointer"
          onClick={handleTeddyClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleTeddyClick()}
          title="Click Teddy to play!"
          aria-label="Teddy the puppy. Click to play."
        >
          {pupSpeech ? (
            <span
              className="font-plush-text absolute -top-8 left-1/2 -translate-x-1/2 bg-milk text-cocoa text-[0.95rem] font-bold px-3 py-1 rounded-full shadow-md border-2 border-cocoa whitespace-nowrap animate-bounce z-10 pointer-events-none"
            >
              {pupSpeech}
            </span>
          ) : (
            <span aria-hidden="true" className="tp-notes__bubble font-plush">
              <span className="tp-notes__q">?</span>
              <span className="tp-notes__a">!</span>
            </span>
          )}
          <PupBuddy
            pose={pupPose}
            facing="right"
            label="Teddy, reading the notes"
            animated={true}
          />
        </div>

        <a
          href={askHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp tp-notes__ask"
        >
          Ask your own question
        </a>
      </aside>

      {/* Corkboard with pinned notes */}
      <div className="tp-notes__board">
        <ul className="tp-notes__list">
          {filteredFaqs.map((faq, idx) => {
            const isUnfolded =
              openId === faq.id ||
              (Boolean(normalizedQuery) && faq.answer.toLowerCase().includes(normalizedQuery));

            return (
              <li
                key={faq.id}
                className="tp-note"
                data-reveal="true"
                data-armed="true"
                data-revealed={isRevealed ? 'true' : undefined}
                data-unfolded={isUnfolded ? '' : undefined}
                style={{
                  '--tilt': `${TILTS[idx % TILTS.length]}deg`,
                  '--pin': PIN_COLORS[idx % PIN_COLORS.length],
                  '--i': idx,
                }}
              >
                <span aria-hidden="true" className="tp-note__pin" />
                <h2 className="tp-note__q">
                  <button
                    type="button"
                    id={`q-${faq.id}`}
                    aria-expanded={isUnfolded}
                    aria-controls={`a-${faq.id}`}
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  >
                    <span className="font-plush-text">
                      <Highlight text={faq.question} query={query} />
                    </span>
                    <span aria-hidden="true" className="tp-note__chevron" />
                  </button>
                </h2>
                <div
                  id={`a-${faq.id}`}
                  role="region"
                  aria-labelledby={`q-${faq.id}`}
                  className="tp-note__answer"
                  inert={!isUnfolded}
                >
                  <div className="tp-note__flap">
                    <p>
                      <Highlight text={faq.answer} query={query} />
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {filteredFaqs.length === 0 && (
          <div className="tp-note tp-note--empty">
            <span aria-hidden="true" className="tp-note__pin" />
            <p className="font-plush-text text-[1.2rem] font-bold">
              No note about “{trimmed}” yet.
            </p>
            <p className="mt-2">
              <a
                href={askHref}
                target="_blank"
                rel="noopener noreferrer"
                className="link-ink"
              >
                Ask us on WhatsApp
              </a>{' '}
              and we&apos;ll answer.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
