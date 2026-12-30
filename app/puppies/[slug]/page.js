import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { puppies } from '@/data/puppies';
import { siteConfig } from '@/data/site-config';
import StoryRibbon from '@/components/StoryRibbon';
import ImageGallery from '@/components/ImageGallery';
import PupBuddy from '@/components/PupBuddy';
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

  const title = puppy.name
    ? `${puppy.name}, ${puppy.breed} puppy | TeddyPups U.A.E.`
    : `${puppy.displayName || puppy.breed} puppy (${puppy.genderLabel?.toLowerCase() || puppy.gender}) | TeddyPups U.A.E.`;

  const originDesc = puppy.origin?.slug === 'imported' ? 'imported' : 'in Dubai showroom';
  const genderDesc = puppy.genderLabel?.toLowerCase() || puppy.gender;
  const nameDesc = puppy.name || puppy.displayName || puppy.breed;

  return {
    title,
    description: `Meet ${nameDesc}: ${puppy.breed}, ${genderDesc}, ${puppy.age} old, ${originDesc}. Real photos and video from TeddyPups U.A.E.`,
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

  const displayName = puppy.name || puppy.displayName || puppy.breed;
  const prevName = prevPuppy.name || prevPuppy.displayName || prevPuppy.breed;
  const nextName = nextPuppy.name || nextPuppy.displayName || nextPuppy.breed;

  const waLink = siteConfig.getPuppyWhatsAppLink(displayName, puppy.breed, puppy.slug);

  const whereLabel =
    puppy.origin?.slug === 'imported' || puppy.origin?.name === 'Imported'
      ? 'Imported for you'
      : 'In Dubai showroom';

  const isShowroom =
    puppy.origin?.slug === 'local' ||
    puppy.origin?.name === 'Local' ||
    puppy.where === 'In Dubai Showroom';

  const wayHomeTitle = isShowroom ? 'Taking your puppy home' : 'Coming home from abroad';

  const mediaList = puppy.media && puppy.media.length > 0 ? puppy.media : puppy.cover ? [puppy.cover] : [];

  return (
    <article
      className="tp-storybook"
      style={{
        background:
          'linear-gradient(180deg, color-mix(in oklab, #785838 24%, var(--color-milk)) 0, var(--color-milk) 85%)',
      }}
    >
      <StoryRibbon />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Puppies',
                item: 'https://puppy.instabizweb.com/puppies',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: displayName,
                item: `https://puppy.instabizweb.com/puppies/${puppy.slug}`,
              },
            ],
          }),
        }}
      />

      <div className="gutter mx-auto max-w-[110rem] pb-20 pt-8 md:pt-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-[0.95rem] font-semibold text-cocoa-soft">
          <Link href="/puppies" className="link-ink">
            Available puppies
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{displayName}</span>
        </nav>

        {/* Chapter 1: Introduction */}
        <p className="tp-chapter">
          <span aria-hidden="true" className="tp-chapter__n font-plush">
            1
          </span>
          <span className="font-scrawl">hello, it's me</span>
        </p>

        {/* Chapter 1 Storybook Grid */}
        <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Media Gallery */}
          <div className="min-w-0 lg:col-span-7">
            <ImageGallery name={displayName} puppyName={displayName} media={mediaList} />
          </div>

          {/* Right Column: Sticky Tag Board */}
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+5.5rem)]">
              <div
                className="tp-tag tp-board mt-16 !rounded-[2.2rem_2.2rem_2.2rem_0.6rem] !p-7 md:!p-9 lg:mt-20"
                data-reveal="true"
              >
                <span aria-hidden="true" className="tp-tag__ring" />
                <PupBuddy
                  pose="peek"
                  facing="right"
                  className="absolute -top-[4.8rem] right-6 w-[9.5rem]"
                  style={{ position: 'absolute', top: '-4.8rem', right: '1.5rem', width: '9.5rem' }}
                  label={`Teddy, peeking over ${displayName}'s tag`}
                />
                <span className="chip">
                  <svg
                    viewBox="0 0 64 64"
                    className="size-4 text-toffee"
                    aria-hidden="true"
                    fill="currentColor"
                  >
                    <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
                  </svg>
                  {puppy.status ? puppy.status.charAt(0).toUpperCase() + puppy.status.slice(1) : 'Available'}
                </span>

                <h1 className="font-plush mt-4 text-[clamp(2.6rem,5vw,4.6rem)]">
                  {displayName}
                </h1>
                <p className="mt-2 text-lg font-semibold text-cocoa-soft">{puppy.breed}</p>

                <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <dt className="font-scrawl text-sm text-cocoa-soft">Breed</dt>
                    <dd className="mt-0.5 text-[1.05rem] font-semibold">{puppy.breed}</dd>
                  </div>
                  <div>
                    <dt className="font-scrawl text-sm text-cocoa-soft">Boy or girl</dt>
                    <dd className="mt-0.5 text-[1.05rem] font-semibold">
                      {puppy.genderLabel || (puppy.gender === 'male' ? 'Boy' : 'Girl')}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-scrawl text-sm text-cocoa-soft">Age</dt>
                    <dd className="mt-0.5 text-[1.05rem] font-semibold">{puppy.age}</dd>
                  </div>
                  <div>
                    <dt className="font-scrawl text-sm text-cocoa-soft">Where</dt>
                    <dd className="mt-0.5 text-[1.05rem] font-semibold">{whereLabel}</dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    Ask about {displayName} on WhatsApp
                  </a>

                  <a
                    href={`#enquire-${puppy.slug}`}
                    className="btn btn-ghost"
                  >
                    Send an enquiry
                  </a>
                </div>
              </div>

              {/* Chapter 2: What comes with puppy */}
              <div className="tp-paper mt-8 -rotate-1">
                <p className="tp-chapter">
                  <span aria-hidden="true" className="tp-chapter__n font-plush">
                    2
                  </span>
                  <span className="font-scrawl">what comes with {displayName}</span>
                </p>
                <h2 className="font-plush mt-1 text-[1.9rem]">Every Teddy Pup comes</h2>
                <ul className="mt-4 space-y-2.5">
                  <li className="flex items-start gap-3 font-semibold">
                    <svg
                      viewBox="0 0 32 32"
                      className="mt-0.5 size-6 shrink-0 text-toffee-deep"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 17l7 7L27 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Vaccinated
                  </li>
                  <li className="flex items-start gap-3 font-semibold">
                    <svg
                      viewBox="0 0 32 32"
                      className="mt-0.5 size-6 shrink-0 text-toffee-deep"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 17l7 7L27 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Dewormed
                  </li>
                  <li className="flex items-start gap-3 font-semibold">
                    <svg
                      viewBox="0 0 32 32"
                      className="mt-0.5 size-6 shrink-0 text-toffee-deep"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 17l7 7L27 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Verified health certificate from licensed vets
                  </li>
                  <li className="flex items-start gap-3 font-semibold">
                    <svg
                      viewBox="0 0 32 32"
                      className="mt-0.5 size-6 shrink-0 text-toffee-deep"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 17l7 7L27 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Thoroughly checked before joining your family
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter 3: The Way Home */}
        <section aria-labelledby={`home-steps-${puppy.slug}`} className="mt-20">
          <p className="tp-chapter">
            <span aria-hidden="true" className="tp-chapter__n font-plush">
              3
            </span>
            <span className="font-scrawl">the way home</span>
          </p>
          <h2 id={`home-steps-${puppy.slug}`} className="font-plush text-big mt-3">
            {wayHomeTitle}
          </h2>
          <ol className="tp-trail tp-trail--row tp-trail--paws mt-10">
            <li>
              <span aria-hidden="true" className="tp-trail__num font-plush">
                1
              </span>
              <h3 className="font-plush-text text-xl font-bold leading-tight">
                Reserve your puppy
              </h3>
              <p className="mt-2 max-w-[38ch] text-cocoa-soft">
                Tell us which puppy has captured your heart.
              </p>
            </li>
            <li>
              <span aria-hidden="true" className="tp-trail__num font-plush">
                2
              </span>
              <h3 className="font-plush-text text-xl font-bold leading-tight">
                Personalized consultation
              </h3>
              <p className="mt-2 max-w-[38ch] text-cocoa-soft">
                We finalize details with you and share updates on your puppy's journey.
              </p>
            </li>
            <li>
              <span aria-hidden="true" className="tp-trail__num font-plush">
                3
              </span>
              <h3 className="font-plush-text text-xl font-bold leading-tight">
                Import and arrival
              </h3>
              <p className="mt-2 max-w-[38ch] text-cocoa-soft">
                We manage health checks, travel arrangements, and documentation.
              </p>
            </li>
            <li>
              <span aria-hidden="true" className="tp-trail__num font-plush">
                4
              </span>
              <h3 className="font-plush-text text-xl font-bold leading-tight">
                Welcome home
              </h3>
              <p className="mt-2 max-w-[38ch] text-cocoa-soft">
                We help your new puppy settle in and ensure a smooth transition into your home.
              </p>
            </li>
          </ol>
        </section>

        {/* Chapter 4: Dear TeddyPups (Enquiry Letter) */}
        <section
          id={`enquire-${puppy.slug}`}
          aria-labelledby={`enquire-title-${puppy.slug}`}
          className="tp-letter mt-20 grid gap-10 lg:grid-cols-12"
        >
          <span aria-hidden="true" className="tp-letter__stamp">
            <svg
              viewBox="0 0 64 64"
              className="size-9"
              aria-hidden="true"
              fill="currentColor"
            >
              <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
            </svg>
          </span>
          <div className="lg:col-span-4">
            <p className="tp-chapter">
              <span aria-hidden="true" className="tp-chapter__n font-plush">
                4
              </span>
              <span className="font-scrawl">dear TeddyPups…</span>
            </p>
            <h2 id={`enquire-title-${puppy.slug}`} className="font-plush text-big mt-2">
              Ask about {displayName}
            </h2>
            <p className="mt-4 text-cocoa-soft">
              Leave your details and our team will get back to you promptly — or message us on WhatsApp for the quickest reply.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactLetterForm
              puppy={{ id: puppy.id, label: `${displayName} (${puppy.breed})` }}
              success={{
                heading: 'Message received!',
                body: 'Thank you — our team will get back to you promptly. For the quickest reply, message us on WhatsApp.',
              }}
              whatsappHref={waLink}
            />
          </div>
        </section>

        {/* Previous / Next Pup Navigation */}
        <nav aria-label="More puppies" className="mt-16 grid gap-4 sm:grid-cols-2">
          <Link
            href={`/puppies/${prevPuppy.slug}`}
            className="group flex items-center gap-5 rounded-[2rem] border-[3px] border-cocoa bg-milk p-4 transition-transform duration-500 hover:-rotate-1 sm:last:flex-row-reverse sm:last:text-right"
          >
            <span className="relative block h-24 w-20 shrink-0 overflow-hidden rounded-[999px_999px_0.6rem_0.6rem] border-[3px] border-cocoa bg-honey-soft">
              <Image
                src={prevPuppy.cover?.url || prevPuppy.media?.[0]?.url || '/brand/logo.png'}
                alt={prevPuppy.cover?.alt || `${prevPuppy.genderLabel || ''} ${prevPuppy.breed} puppy`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </span>
            <span>
              <span className="font-scrawl block text-sm text-cocoa-soft">Previous pup</span>
              <span className="font-plush text-[1.6rem]">{prevName}</span>
            </span>
          </Link>

          <Link
            href={`/puppies/${nextPuppy.slug}`}
            className="group flex items-center gap-5 rounded-[2rem] border-[3px] border-cocoa bg-milk p-4 transition-transform duration-500 hover:-rotate-1 sm:last:flex-row-reverse sm:last:text-right"
          >
            <span className="relative block h-24 w-20 shrink-0 overflow-hidden rounded-[999px_999px_0.6rem_0.6rem] border-[3px] border-cocoa bg-honey-soft">
              <Image
                src={nextPuppy.cover?.url || nextPuppy.media?.[0]?.url || '/brand/logo.png'}
                alt={nextPuppy.cover?.alt || `${nextPuppy.genderLabel || ''} ${nextPuppy.breed} puppy`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </span>
            <span>
              <span className="font-scrawl block text-sm text-cocoa-soft">Next pup</span>
              <span className="font-plush text-[1.6rem]">{nextName}</span>
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
