import Link from 'next/link';
import { siteConfig } from '@/data/site-config';

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center p-6 text-center">
      <div className="max-w-lg rounded-[2.5rem] border-[3px] border-cocoa bg-[#fff9ea] p-8 shadow-md sm:p-12">
        {/* Missing Poster Header */}
        <span className="font-scrawl block text-lg font-bold text-toffee">
          have you seen this page?
        </span>
        <h1 className="font-plush mt-2 text-4xl text-cocoa">
          404 : this page has wandered off
        </h1>

        <div className="my-6 mx-auto flex size-24 items-center justify-center rounded-3xl border-2 border-cocoa bg-honey/30">
          <svg viewBox="0 0 64 64" className="size-14 text-cocoa" fill="currentColor">
            <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
          </svg>
        </div>

        <p className="text-base text-cocoa/80 leading-relaxed">
          One page, last seen wandering off. It answers to the address you typed, but it isn't here any more. Teddy is on the case!
        </p>

        {/* Action tabs */}
        <div className="mt-8 border-t border-dashed border-cocoa/20 pt-6">
          <span className="font-scrawl block text-xs text-cocoa/70 mb-3">if found, take a tab:</span>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link href="/puppies" className="btn btn-outline">
              Available puppies
            </Link>
            <a
              href={siteConfig.getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
