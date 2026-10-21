'use client';

import { useState } from 'react';

export default function FAQAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0); // Open first item by default

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <dl className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`tp-qa overflow-hidden rounded-[2rem] border-[3px] border-cocoa transition-all ${
              isOpen ? 'bg-[#fff9ea] shadow-md' : 'bg-milk hover:bg-honey/10'
            }`}
          >
            <dt>
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                className="tp-qa__q flex w-full items-center justify-between gap-4 p-6 text-left font-plush text-lg text-cocoa sm:text-xl"
              >
                <span>{item.question}</span>
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-cocoa font-mono text-sm font-bold transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-cocoa text-milk' : 'bg-honey/40 text-cocoa'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </dt>
            {isOpen && (
              <dd className="tp-qa__a border-t border-cocoa/15 px-6 pb-6 pt-4 text-base leading-relaxed text-cocoa/85">
                <p>{item.answer}</p>
              </dd>
            )}
          </div>
        );
      })}
    </dl>
  );
}
