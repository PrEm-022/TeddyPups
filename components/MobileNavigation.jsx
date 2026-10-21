'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/site-config';

export default function MobileNavigation({ isOpen, onClose }) {
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-honey p-0 text-cocoa">
      <div className="flex h-full flex-col gutter pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-5">
        {/* Top bar with playful scrawl and close button */}
        <div className="flex items-center justify-between">
          <span className="font-scrawl text-lg">where to, friend?</span>
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-full bg-cocoa px-5 font-semibold text-milk transition hover:opacity-90"
            aria-label="Close menu"
          >
            Close
          </button>
        </div>

        {/* Big plush navigation list */}
        <nav aria-label="Mobile" className="mt-8 flex-1 overflow-y-auto">
          <ul className="space-y-1">
            {siteConfig.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={isActive ? 'page' : undefined}
                    data-active={isActive ? 'true' : 'false'}
                    className="tp-menu-link font-plush flex items-center justify-between py-2.5 text-[clamp(2.2rem,9vw,3.2rem)] leading-tight text-cocoa transition hover:translate-x-2"
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <svg viewBox="0 0 64 64" className="size-8 text-toffee" aria-hidden="true" fill="currentColor">
                        <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
                      </svg>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom actions */}
        <div className="space-y-3 pt-6 border-t border-cocoa/15">
          <a
            href={siteConfig.getWhatsAppLink()}
            className="btn btn-whatsapp w-full text-center"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp us
          </a>
          <p className="text-center text-sm font-medium text-cocoa/80">{siteConfig.phone}</p>
        </div>
      </div>
    </div>
  );
}
