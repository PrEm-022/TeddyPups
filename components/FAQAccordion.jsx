'use client';

import { useState } from 'react';

export default function FAQAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0); // Open first item by default

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <dl className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`tp-qa overflow-hidden rounded-[2rem] border-[3px] border-cocoa transition-all duration-300 ${
              isOpen ? 'bg-[#fff9ea] shadow-md' : 'bg-milk hover:bg-honey/15'
            }`}
          >
            <dt>
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                className="tp-qa__q flex w-full items-center justify-between gap-4 p-6 text-left font-plush text-lg text-cocoa transition-colors sm:text-xl"
              >
                <span className="flex items-center gap-3">
                  <svg
                    viewBox="0 0 40 40"
                    className="size-5 shrink-0 text-toffee"
                    aria-hidden="true"
                    fill="currentColor"
                  >
                    <path d="M20 3c1.6 9.4 7.6 15.4 17 17-9.4 1.6-15.4 7.6-17 17-1.6-9.4-7.6-15.4-17-17 9.4-1.6 15.4-7.6 17-17z" />
                  </svg>
                  <span>{item.question}</span>
                </span>
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-cocoa text-base font-bold transition-transform duration-300 ${
                    isOpen
                      ? 'rotate-180 bg-cocoa text-milk shadow-sm'
                      : 'bg-honey/40 text-cocoa'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </dt>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <dd className="tp-qa__a border-t border-cocoa/15 px-6 pb-6 pt-4 text-base leading-relaxed text-cocoa/85">
                  <p>{item.answer}</p>
                </dd>
              </div>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
