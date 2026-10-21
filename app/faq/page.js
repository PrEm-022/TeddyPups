import Link from 'next/link';
import { faqs } from '@/data/faqs';
import { siteConfig } from '@/data/site-config';
import FAQAccordion from '@/components/FAQAccordion';

export const metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Find answers to all your questions about adopting a teacup puppy from TeddyPups U.A.E., including health guarantees, showroom visits, vaccinations, and delivery.',
};

export default function FAQPage() {
  return (
    <div data-page="faq" className="tp-page min-h-screen">
      <section aria-labelledby="faq-title" className="py-12 md:py-16">
        <div className="gutter mx-auto max-w-4xl">
          {/* Header */}
          <div className="border-b border-cocoa/15 pb-8 text-center sm:text-left">
            <p className="font-scrawl text-lg text-toffee-ink">frequently asked questions</p>
            <h1 id="faq-title" className="font-plush text-giant mt-1 text-cocoa">
              Questions, answered
            </h1>
            <p className="mt-4 text-base text-cocoa/80 leading-relaxed max-w-2xl">
              Everything you need to know about our teacup puppies, health guarantees, veterinary paperwork, and adoption process in Dubai.
            </p>
          </div>

          {/* Accordion Component */}
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>

          {/* Still Have Questions CTA */}
          <div className="mt-16 rounded-[2.5rem] border-[3px] border-cocoa bg-[#fff9ea] p-8 text-center sm:p-12">
            <h2 className="font-plush text-2xl text-cocoa sm:text-3xl">Still have questions?</h2>
            <p className="font-scrawl mx-auto mt-2 max-w-md text-lg text-toffee-ink">
              We're always here to help. Reach out directly on WhatsApp or visit our Downtown Dubai showroom!
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a
                href={siteConfig.getWhatsAppLink('Hi TeddyPups! I have a question about adopting a puppy.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Chat on WhatsApp
              </a>
              <Link href="/contact" className="btn btn-outline">
                Visit & contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
