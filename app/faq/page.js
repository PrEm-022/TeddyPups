import { faqs } from '@/data/faqs';
import { siteConfig } from '@/data/site-config';
import FAQNoticeBoard from '@/components/FAQNoticeBoard';

export const metadata = {
  title: 'Questions & answers',
  description:
    'Everything you need to know about our miniature and teacup puppies in Dubai — health certificates, meeting in person, delivery, and imports.',
};

export default function FAQPage() {
  const askWhatsAppHref = siteConfig.getWhatsAppLink('Hi TeddyPups! I have a question:');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <div data-page="faq" className="tp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section
        data-pup-scene="true"
        data-tone="dark"
        className="tp-scene tp-faqroom overflow-hidden"
        style={{ '--sky-top': '#a95e32', '--sky-bottom': '#331c11' }}
        aria-labelledby="faq-title"
      >
        <div className="gutter relative mx-auto max-w-[110rem] pb-24 pt-10 md:pt-16">
          {/* Subtle ambient twinkling stars in the dark warm sunset sky */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <span
              className="absolute top-[8%] left-[16%] w-2 h-2 rounded-full bg-[#f2be6b] opacity-40 animate-faq-twinkle"
              style={{ animationDelay: '0s' }}
            />
            <span
              className="absolute top-[20%] right-[14%] w-1.5 h-1.5 rounded-full bg-[#fff4dd] opacity-40 animate-faq-twinkle"
              style={{ animationDelay: '1.2s' }}
            />
            <span
              className="absolute top-[36%] left-[7%] w-2 h-2 rounded-full bg-[#f2be6b] opacity-30 animate-faq-twinkle"
              style={{ animationDelay: '2.4s' }}
            />
            <span
              className="absolute top-[14%] right-[32%] w-2.5 h-2.5 rounded-full bg-[#fbe3b4] opacity-35 animate-faq-twinkle"
              style={{ animationDelay: '0.6s' }}
            />
            <span
              className="absolute top-[48%] right-[8%] w-1.5 h-1.5 rounded-full bg-[#f2be6b] opacity-35 animate-faq-twinkle"
              style={{ animationDelay: '1.8s' }}
            />
          </div>

          <header className="max-w-4xl relative z-10">
            <h1 id="faq-title" className="font-plush text-giant">
              Questions &amp; answers
            </h1>
            <p className="text-lede mt-6 max-w-[52ch] text-[var(--ink-soft)]">
              Can&apos;t find what you&apos;re looking for? Message us on WhatsApp — our team is available 24/7.
            </p>
          </header>

          <div className="mt-12 md:mt-16">
            <FAQNoticeBoard faqs={faqs} askHref={askWhatsAppHref} />
          </div>
        </div>
      </section>
    </div>
  );
}
