import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { puppies } from '@/data/puppies';
import { siteConfig } from '@/data/site-config';
import ImageGallery from '@/components/ImageGallery';
import ContactLetterForm from '@/components/ContactLetterForm';

export async function generateStaticParams() {
  return puppies.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const puppy = puppies.find((p) => p.slug === slug);

  if (!puppy) {
    return {
      title: 'Puppy Not Found',
    };
  }

  return {
    title: `${puppy.name}, ${puppy.breed} puppy`,
    description: `Meet ${puppy.name}: ${puppy.breed}, ${puppy.genderLabel || puppy.gender}, ${puppy.age} old, ${puppy.origin?.name || 'Local'}. Real photos and video from TeddyPups U.A.E.`,
  };
}

export default async function PuppyDetailPage({ params }) {
  const { slug } = await params;
  const currentIndex = puppies.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const puppy = puppies[currentIndex];
  const prevPuppy = currentIndex > 0 ? puppies[currentIndex - 1] : puppies[puppies.length - 1];
  const nextPuppy = currentIndex < puppies.length - 1 ? puppies[currentIndex + 1] : puppies[0];

  const waLink = siteConfig.getPuppyWhatsAppLink(puppy.name, puppy.breed, puppy.slug);

  return (
    <div data-page="pup" className="tp-page min-h-screen">
      <article
        className="tp-storybook min-h-screen pb-24 pt-8 md:pt-12"
        style={{
          background: 'linear-gradient(180deg, color-mix(in oklab, #785838 20%, var(--color-milk)) 0%, var(--color-milk) 85%)',
        }}
      >
        <div className="gutter mx-auto max-w-[110rem]">
          {/* Breadcrumbs & Back Link */}
          <div className="flex items-center justify-between pb-8">
            <Link
              href="/puppies"
              className="inline-flex items-center gap-2 rounded-full border border-cocoa/20 bg-milk/80 px-4 py-2 text-sm font-semibold text-cocoa backdrop-blur-sm transition hover:bg-milk"
            >
              <span>← Back to all puppies</span>
            </Link>

            <span className="font-scrawl text-sm text-cocoa/70">
              chapter {currentIndex + 1} of {puppies.length}
            </span>
          </div>

          {/* Main Storybook Grid */}
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Media Gallery */}
            <div className="lg:col-span-7">
              <ImageGallery media={puppy.media || [puppy.cover]} puppyName={puppy.name} />
            </div>

            {/* Right Column: Storybook Details & Chapter 1 */}
            <div className="lg:col-span-5">
              <div className="rounded-[2.5rem] border-[3px] border-cocoa bg-milk p-6 shadow-md sm:p-10">
                {/* Chapter Number & Status */}
                <div className="flex items-center justify-between">
                  <span className="font-scrawl text-lg text-toffee">chapter one · the introduction</span>
                  <span className="rounded-full bg-honey/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cocoa">
                    {puppy.status || 'Available'}
                  </span>
                </div>

                {/* Name */}
                <h1 className="font-plush mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-none text-cocoa">
                  {puppy.name}
                </h1>
                <p className="mt-2 text-lg font-semibold text-cocoa/80">{puppy.breed}</p>

                {/* Specifications Grid */}
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-cocoa/15 py-6">
                  <div>
                    <dt className="font-scrawl text-sm text-cocoa/70">Breed</dt>
                    <dd className="mt-0.5 text-base font-bold text-cocoa">{puppy.breed}</dd>
                  </div>
                  <div>
                    <dt className="font-scrawl text-sm text-cocoa/70">Gender</dt>
                    <dd className="mt-0.5 text-base font-bold text-cocoa">
                      {puppy.genderLabel || (puppy.gender === 'male' ? 'Boy' : 'Girl')}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-scrawl text-sm text-cocoa/70">Age</dt>
                    <dd className="mt-0.5 text-base font-bold text-cocoa">{puppy.age}</dd>
                  </div>
                  <div>
                    <dt className="font-scrawl text-sm text-cocoa/70">Origin</dt>
                    <dd className="mt-0.5 text-base font-bold text-toffee">
                      {puppy.origin?.name === 'Local' ? 'In Dubai Showroom' : 'Imported on Request'}
                    </dd>
                  </div>
                </dl>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp w-full text-center py-4 text-base shadow-sm"
                  >
                    Enquire about {puppy.name} on WhatsApp
                  </a>

                  <a
                    href="#enquire"
                    className="btn btn-outline w-full text-center py-3.5 text-sm"
                  >
                    Write a letter to adopt {puppy.name}
                  </a>
                </div>
              </div>

              {/* Chapter 2: What comes with puppy */}
              <div className="tp-paper mt-8 -rotate-1 rounded-[2.5rem] border-[3px] border-cocoa bg-[#fff9ea] p-6 sm:p-8 shadow-sm">
                <p className="tp-chapter flex items-center gap-3">
                  <span aria-hidden="true" className="tp-chapter__n font-plush text-2xl text-toffee">
                    2
                  </span>
                  <span className="font-scrawl text-lg text-cocoa">what comes with {puppy.name}</span>
                </p>

                <ul className="mt-5 space-y-3 text-sm text-cocoa/85">
                  <li className="flex items-start gap-2.5">
                    <span className="text-toffee font-bold">✓</span>
                    <span>Official Puppy Passport with microchip identification</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-toffee font-bold">✓</span>
                    <span>Full vaccination records & multi-panel veterinary health certificate</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-toffee font-bold">✓</span>
                    <span>Pre-departure travel crate and soft blanket with mother's scent</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-toffee font-bold">✓</span>
                    <span>24/7 post-adoption care and nutrition guidance on WhatsApp</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Chapter 3: Bringing Puppy Home Steps */}
          <section aria-labelledby="home-steps" className="mt-20 border-t border-cocoa/15 pt-12">
            <p className="tp-chapter flex items-center gap-3">
              <span aria-hidden="true" className="tp-chapter__n font-plush text-2xl text-toffee">
                3
              </span>
              <span className="font-scrawl text-lg text-cocoa">bringing {puppy.name} home</span>
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="rounded-3xl border-2 border-cocoa/20 bg-milk p-6">
                <span className="font-plush text-2xl text-toffee">01</span>
                <h3 className="font-plush mt-2 text-xl text-cocoa">Meet in person or call</h3>
                <p className="mt-2 text-sm text-cocoa/75 leading-relaxed">
                  Schedule a private visit at our Downtown Dubai showroom, or request a live video call to watch {puppy.name} play.
                </p>
              </div>

              <div className="rounded-3xl border-2 border-cocoa/20 bg-milk p-6">
                <span className="font-plush text-2xl text-toffee">02</span>
                <h3 className="font-plush mt-2 text-xl text-cocoa">Health verification</h3>
                <p className="mt-2 text-sm text-cocoa/75 leading-relaxed">
                  Review complete medical records, microchip scan, and pedigree documentation with our certified team.
                </p>
              </div>

              <div className="rounded-3xl border-2 border-cocoa/20 bg-milk p-6">
                <span className="font-plush text-2xl text-toffee">03</span>
                <h3 className="font-plush mt-2 text-xl text-cocoa">Same-day or delivery</h3>
                <p className="mt-2 text-sm text-cocoa/75 leading-relaxed">
                  Take {puppy.name} home the same day from Downtown Dubai or receive chauffeured VIP delivery across the UAE.
                </p>
              </div>
            </div>
          </section>

          {/* Chapter 4: Interactive Storybook Letterform */}
          <section id="enquire" aria-labelledby="enquire-title" className="mt-20 border-t border-cocoa/15 pt-12">
            <div className="max-w-3xl">
              <p className="tp-chapter flex items-center gap-3">
                <span aria-hidden="true" className="tp-chapter__n font-plush text-2xl text-toffee">
                  4
                </span>
                <span className="font-scrawl text-lg text-cocoa">send a letter to adopt {puppy.name}</span>
              </p>
              <h2 id="enquire-title" className="font-plush mt-2 text-3xl text-cocoa">
                Ready to welcome {puppy.name}?
              </h2>
              <p className="mt-2 text-base text-cocoa/75">
                Fill out Teddy's letterform below. Our team in Downtown Dubai will reply on WhatsApp or phone within the hour.
              </p>
            </div>

            <div className="mt-8 max-w-3xl">
              <ContactLetterForm preselectedPuppyId={puppy.id} puppyName={puppy.name} />
            </div>
          </section>

          {/* Next / Previous Pup Navigation */}
          <nav aria-label="More puppies" className="mt-20 border-t border-cocoa/15 pt-12 grid gap-6 sm:grid-cols-2">
            <Link
              href={`/puppies/${prevPuppy.slug}`}
              className="group flex items-center gap-5 rounded-[2rem] border-[3px] border-cocoa bg-milk p-5 transition hover:bg-honey/15 hover:shadow-md"
            >
              <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border-2 border-cocoa">
                <Image
                  src={prevPuppy.cover?.url || prevPuppy.media?.[0]?.url || '/brand/logo.png'}
                  alt={prevPuppy.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-scrawl text-xs text-cocoa/60">← previous puppy</span>
                <p className="font-plush text-xl text-cocoa group-hover:text-toffee">{prevPuppy.name}</p>
                <p className="text-xs text-cocoa/75">{prevPuppy.breed} · {prevPuppy.genderLabel || prevPuppy.gender}</p>
              </div>
            </Link>

            <Link
              href={`/puppies/${nextPuppy.slug}`}
              className="group flex items-center justify-between gap-5 rounded-[2rem] border-[3px] border-cocoa bg-milk p-5 transition hover:bg-honey/15 hover:shadow-md sm:flex-row-reverse sm:text-right"
            >
              <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border-2 border-cocoa">
                <Image
                  src={nextPuppy.cover?.url || nextPuppy.media?.[0]?.url || '/brand/logo.png'}
                  alt={nextPuppy.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-scrawl text-xs text-cocoa/60">next puppy →</span>
                <p className="font-plush text-xl text-cocoa group-hover:text-toffee">{nextPuppy.name}</p>
                <p className="text-xs text-cocoa/75">{nextPuppy.breed} · {nextPuppy.genderLabel || nextPuppy.gender}</p>
              </div>
            </Link>
          </nav>
        </div>
      </article>
    </div>
  );
}
