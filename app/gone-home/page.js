import Link from 'next/link';
import Image from 'next/image';
import { goneHomePuppies } from '@/data/gone-home';

export const metadata = {
  title: 'Gone home',
  description: 'TeddyPups puppies who have already joined their families in Dubai and the UAE.',
};

export default function GoneHomePage() {
  return (
    <div data-page="gone" className="tp-page min-h-screen">
      <div className="gutter mx-auto max-w-[110rem] pb-24 pt-10 md:pt-16">
        {/* Header */}
        <header className="tp-boothhead border-b border-cocoa/15 pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="font-plush text-giant flex items-center gap-3">
              <span>Gone home</span>
              <svg
                viewBox="0 0 48 44"
                className="size-8 inline-block text-toffee fill-none stroke-current"
                strokeWidth="3"
                aria-hidden="true"
              >
                <path d="M24 40C10 30 4 22 4 14.5 4 8.7 8.6 4 14.3 4c4.1 0 7.6 2.4 9.7 6 2.1-3.6 5.6-6 9.7-6C39.4 4 44 8.7 44 14.5 44 22 38 30 24 40z" />
              </svg>
            </h1>
            <p className="mt-4 text-base text-cocoa/80 leading-relaxed">
              These cherished TeddyPups puppies have already boarded their flight or walked out our showroom doors into the arms of loving forever families.
            </p>
          </div>

          <Link
            href="/puppies"
            className="btn btn-outline self-start md:self-end"
          >
            ← View available puppies
          </Link>
        </header>

        {/* Vintage Ticket Stubs Grid */}
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {goneHomePuppies.map((ticket, idx) => (
            <li
              key={ticket.id || idx}
              className="tp-ticket"
              data-reveal="true"
              style={{ '--tilt': ticket.tilt || '0deg' }}
            >
              <div className="tp-ticket__link flex overflow-hidden rounded-[2rem] border-[3px] border-cocoa bg-milk shadow-sm transition hover:scale-[1.02] hover:shadow-md">
                {/* Main Ticket Portion */}
                <div className="tp-ticket__main flex flex-1 items-center gap-4 p-4">
                  {/* Photo */}
                  <div className="tp-ticket__photo relative size-20 shrink-0 overflow-hidden rounded-2xl border-2 border-cocoa bg-honey/20">
                    <Image
                      src={ticket.imageUrl || '/brand/logo.png'}
                      alt={ticket.imageAlt || ticket.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  {/* Body Info */}
                  <div className="tp-ticket__body min-w-0 flex-1">
                    <span className="font-scrawl tp-ticket__kicker block text-xs text-toffee">
                      one ticket home
                    </span>
                    <span className="font-plush tp-ticket__name block truncate text-xl font-bold text-cocoa">
                      {ticket.name}
                    </span>
                    <span className="tp-ticket__meta block text-xs text-cocoa/75">
                      {ticket.meta}
                    </span>
                    <div className="tp-ticket__route mt-1.5 flex items-center gap-2 text-[0.7rem] font-bold text-cocoa/60">
                      <span>Dubai showroom</span>
                      <svg viewBox="0 0 60 12" className="h-2 w-8 text-toffee fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                        <path d="M2 6h46" />
                        <path d="M44 2l6 4-6 4" />
                      </svg>
                      <span className="text-toffee">home ♥</span>
                    </div>
                  </div>
                </div>

                {/* Perforated Ticket Stub */}
                <div
                  aria-hidden="true"
                  className="tp-ticket__stub flex w-12 shrink-0 items-center justify-center border-l-2 border-dashed border-cocoa/30 bg-honey/20 p-2 text-center"
                >
                  <span className="font-plush rotate-90 whitespace-nowrap text-[0.7rem] uppercase tracking-widest text-cocoa/70">
                    admit one
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Bottom Banner */}
        <div className="mt-20 rounded-[2.5rem] border-[3px] border-cocoa bg-[#fff9ea] p-8 text-center sm:p-12">
          <h2 className="font-plush text-3xl text-cocoa">Looking for your dream puppy?</h2>
          <p className="font-scrawl mx-auto mt-2 max-w-md text-lg text-toffee-ink">
            Check our current available puppies or tell us which breed you'd love to adopt!
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/puppies" className="btn btn-primary">
              View available puppies
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact our showroom
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
